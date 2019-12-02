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

/**
 * @swagger
 * definitions:
 *   Request:
 *     type: object
 *     properties:
 *       passthrough:
 *         type: string
 *         required: true
 *         example: eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImp0aSI6ImQ5ZjBlMmIxLWY0YzUtNGY0YS05OTMwLWE3YTEwZDIzYzRkZiIsImlhdCI6MTU3NTI5ODE0MiwiZXhwIjoxNTc1MzAxNzQyfQ.KtoOyLgbfbQxVxcel5hNA8AOTjIjHaBHIkDlrkP8AKo
 *       error:
 *         type: string
 *         example: We couldn't verify your address in our system, please try again.
 *
 */

function verifyRequest(req, res, next) {
  try {
    req.body = {
      ...req.body,
      ...jsonwebtoken.verify(req.body.passthrough, publicKey, jwtOptions),
    };
    next();
  } catch (e) {
    res.status(400).json('Invalid passthrough');
  }
}

async function fetchPendingRequest(req, res, next) {
  const {
    body: {requestId, action},
  } = req;
  const request = await getPendingRequest(requestId);
  if (!request || action !== request.metadata.action) {
    log('Request not found. Was it already processed?');
    res.status(404).json(`Unable to find request with id ${requestId}`);
    return;
  }

  next();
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
