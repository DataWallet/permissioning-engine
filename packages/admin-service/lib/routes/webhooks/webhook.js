import {Router} from 'express';
import jsonwebtoken from 'jsonwebtoken';
import debug from 'debug';

import {send} from '@datawallet/bus-stop';
import {UpdateRequestStatus} from '@datawallet/bus-stop/lib/messages/request';
import getS3FileDownloadUrl from '@datawallet/common/node/aws/get-s3-file-download-url';
import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import {DATA_UPLOAD_BUCKET} from '@datawallet/constants/urls';
import {isLive} from '@datawallet/constants/environment';

import {
  fulfill as fulfillPendingRequest,
  getByRequestId as getPendingRequest,
} from '../../models/pending-requests';
import {passport, aws} from '../../config';

const log = debug('admin-service:webhooks:custom');

const {publicKey} = passport.jwt;
export const jwtOptions = {
  algorithms: ['ES512'],
};

function verifyRequest(req, res, next) {
  try {
    req.body = jsonwebtoken.verify(req.body.passthrough, publicKey, jwtOptions);
    next();
  } catch (e) {
    res
      .status(400)
      .json('Invalid passthrough')
      .send();
  }
}

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

const router = Router();

router.use(verifyRequest);

router.post('/:companyId', async (req, res) => {
  const {action, companyId, requestId, userId, correlationId} = req.body;

  const request = await getPendingRequest(requestId);
  if (!request) {
    log('Request not found. Was it already processed?');
    res.status(404).json(`Unable to find request with id ${requestId}`);
    return;
  }

  if (action === ACTIONS.DELETE) {
    await send(
      UpdateRequestStatus.serialize({
        correlationId,
        companyId,
        requestId,
        status: STATUSES.DELETED,
        userId,
      }),
    );
    await fulfillPendingRequest(requestId);
    res.status(204).send();
    return;
  }

  const downloadURL = await getS3FileDownloadUrl({
    awsCredentials,
    Bucket: DATA_UPLOAD_BUCKET,
    Key: requestId,
  }).catch(() => {});

  if (action === ACTIONS.DOWNLOAD) {
    if (!downloadURL) {
      log('No file found');
      res.status(404).json('No file found');
      return;
    }
    await send(
      UpdateRequestStatus.serialize({
        companyId,
        downloadURL,
        requestId,
        status: STATUSES.DOWNLOAD_READY,
        userId,
        correlationId,
        error: null,
      }),
    );
    await fulfillPendingRequest(requestId);
    res.status(204).send();
    return;
  }

  await send(
    UpdateRequestStatus.serialize({
      companyId,
      downloadURL,
      requestId,
      status: downloadURL ? STATUSES.DOWNLOAD_READY : STATUSES.NO_DATA_FOUND,
      userId,
      correlationId,
      error: null,
    }),
  );
  await fulfillPendingRequest(requestId);

  res.status(204).send();
});

export default router;
