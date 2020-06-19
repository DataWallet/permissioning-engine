import {Router} from 'express';
import jsonwebtoken from 'jsonwebtoken';
import debug from 'debug';

import {send} from '@datawallet/bus-stop';
import {UpdateRequestStatus} from '@datawallet/bus-stop/lib/messages/request';
import getS3FileDownloadUrl from '@datawallet/common/node/aws/get-s3-file-download-url';
import getS3FileInfo from '@datawallet/common/node/aws/get-s3-file-info';
import moveFile from '@datawallet/common/node/aws/move-s3-file';
import {STATUSES, USE_CASE_STATUSES} from '@datawallet/constants/cosmos';
import {
  DATA_UPLOAD_BUCKET,
  DATA_UPLOAD_HOLDING_BUCKET,
} from '@datawallet/constants/urls';
import {isLive} from '@datawallet/constants/environment';

import {
  fulfill as fulfillPendingRequest,
  getByRequestId as getPendingRequest,
} from '../../models/pending-requests';
import {updateRequest} from '../../models/user-activity';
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

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

async function getFileDownloadURL({requestId}) {
  const file = await getS3FileInfo({
    awsCredentials,
    Bucket: DATA_UPLOAD_HOLDING_BUCKET,
    Key: requestId,
  });
  if (!file) {
    return null;
  }

  await moveFile({
    awsCredentials,
    SrcBucket: DATA_UPLOAD_HOLDING_BUCKET,
    SrcKey: requestId,
    DestBucket: DATA_UPLOAD_BUCKET,
    DestKey: requestId,
  });

  return getS3FileDownloadUrl({
    awsCredentials,
    Bucket: DATA_UPLOAD_BUCKET,
    Key: requestId,
  });
}

async function fetchPendingRequest(req, res, next) {
  const {
    body: {requestId},
  } = req;
  const request = await getPendingRequest(requestId);
  if (!request) {
    log('Request not found. Was it already processed?');
    res.status(404).json(`Unable to find request with id ${requestId}`);
    return;
  }

  next();
}

const router = Router();

router.use(verifyRequest).use(fetchPendingRequest);

/**
 * @swagger
 *'/{companyId}/lookup-ready':
 *   post:
 *     summary: Notify user that their lookup is ready
 *     description: Notify Datawallet and your user that their data lookup is ready. If no file was uploaded then the user will be sent a "No data found" notification.
 *     produces:
 *       - application/json
 *     consumes:
 *       - application/json
 *     parameters:
 *       - name: companyId
 *         description: the ID of your company in Datawallet
 *         in: path
 *         type: string
 *         required: true
 *       - name: "body"
 *         in: body
 *         description: the passthrough that was given to you from Datawallet on the initial request for the download.
 *         required: true
 *         schema:
 *           $ref: '#/definitions/Request'
 *     responses:
 *       204:
 *         description: Request succeeded
 *       400:
 *         description: Invalid passthrough received
 *       404:
 *         description: Invalid request ID received
 */
router.post('/:companyId/lookup-ready', async (req, res) => {
  const {
    companyId,
    requestId,
    userId,
    correlationId,
    externalId,
    error,
  } = req.body;

  const downloadURL = await getFileDownloadURL({
    requestId,
  });

  // eslint-disable-next-line no-nested-ternary
  const status = error
    ? STATUSES.ERROR
    : downloadURL
    ? STATUSES.DOWNLOAD_READY
    : STATUSES.NO_DATA_FOUND;

  await send(
    UpdateRequestStatus.serialize({
      companyId,
      downloadURL,
      requestId,
      status,
      userId,
      correlationId,
      error,
    }),
  );
  await fulfillPendingRequest(externalId);
  await updateRequest({correlationId, error, status});

  res.status(204).send();
});

/**
 * @swagger
 *'/{companyId}/download-ready':
 *   post:
 *     summary: Notify user that their data download is ready
 *     description: Notify Datawallet and your user that their data download is ready.
 *     produces:
 *       - application/json
 *     consumes:
 *       - application/json
 *     parameters:
 *       - name: companyId
 *         description: the ID of your company in Datawallet
 *         in: path
 *         type: string
 *         required: true
 *       - name: "body"
 *         in: body
 *         description: the passthrough that was given to you from Datawallet on the initial request for the download.
 *         required: true
 *         schema:
 *           $ref: '#/definitions/Request'
 *     responses:
 *       204:
 *         description: Request succeeded
 *       400:
 *         description: Invalid passthrough received
 *       404:
 *         description: File not found or invalid request ID received
 */
router.post('/:companyId/download-ready', async (req, res) => {
  const {
    companyId,
    requestId,
    userId,
    correlationId,
    externalId,
    error,
  } = req.body;

  const downloadURL = await getFileDownloadURL({
    requestId,
  });

  const status = error ? STATUSES.ERROR : STATUSES.DOWNLOAD_READY;
  await send(
    UpdateRequestStatus.serialize({
      companyId,
      downloadURL,
      requestId,
      status,
      userId,
      correlationId,
      error,
    }),
  );
  await fulfillPendingRequest(externalId);
  await updateRequest({correlationId, error, status});
  res.status(204).send();
});

/**
 * @swagger
 *'/{companyId}/deleted':
 *   post:
 *     summary: Notify user that their data has been deleted
 *     description: Notify Datawallet and your user that their data has been deleted.
 *     produces:
 *       - application/json
 *     consumes:
 *       - application/json
 *     parameters:
 *       - name: companyId
 *         description: the ID of your company in Datawallet
 *         in: path
 *         type: string
 *         required: true
 *       - name: "body"
 *         in: body
 *         description: the passthrough that was given to you from Datawallet on the initial request for the deletion.
 *         required: true
 *         schema:
 *           $ref: '#/definitions/Request'
 *     responses:
 *       204:
 *         description: Request succeeded
 *       400:
 *         description: Invalid passthrough received
 *       404:
 *         description: Invalid request ID received
 */
router.post('/:companyId/deleted', async (req, res) => {
  const {
    companyId,
    requestId,
    userId,
    correlationId,
    externalId,
    error,
  } = req.body;
  const status = error ? STATUSES.ERROR : STATUSES.DELETED;
  await send(
    UpdateRequestStatus.serialize({
      correlationId,
      companyId,
      requestId,
      status,
      userId,
    }),
  );
  await fulfillPendingRequest(externalId);
  await updateRequest({correlationId, error, status});
  res.status(204).send();
});

/**
 * @swagger
 *'/{companyId}/acknowledged':
 *   post:
 *     summary: Notify user that their request has been ackowledged and asynchronous (or not) work is being done
 *     description: Notify Datawallet and your user that their data request has been acknowledged (eg: do not sell or rectification of data).
 *     produces:
 *       - application/json
 *     consumes:
 *       - application/json
 *     parameters:
 *       - name: companyId
 *         description: the ID of your company in Datawallet
 *         in: path
 *         type: string
 *         required: true
 *       - name: "body"
 *         in: body
 *         description: the passthrough that was given to you from Datawallet on the initial request.
 *         required: true
 *         schema:
 *           $ref: '#/definitions/Request'
 *     responses:
 *       204:
 *         description: Request succeeded
 *       400:
 *         description: Invalid passthrough received
 *       404:
 *         description: Invalid request ID received
 */
router.post('/:companyId/acknowledged', async (req, res) => {
  const {
    companyId,
    requestId,
    userId,
    correlationId,
    externalId,
    error,
  } = req.body;
  const status = error ? STATUSES.ERROR : STATUSES.ACKNOWLEDGED;

  await send(
    UpdateRequestStatus.serialize({
      correlationId,
      companyId,
      requestId,
      status,
      userId,
    }),
  );
  await fulfillPendingRequest(externalId);
  await updateRequest({correlationId, error, status});
  res.status(204).send();
});

/**
 * @swagger
 *'/{companyId}/changed':
 *   post:
 *     summary: Confirm that the users that permission change has taken place
 *     produces:
 *       - application/json
 *     consumes:
 *       - application/json
 *     parameters:
 *       - name: companyId
 *         description: the ID of your company in Datawallet
 *         in: path
 *         type: string
 *         required: true
 *       - name: "body"
 *         in: body
 *         description: the passthrough that was given to you from Datawallet on the initial request for the download.
 *         required: true
 *         schema:
 *           $ref: '#/definitions/Request'
 *     responses:
 *       204:
 *         description: Permission change succeeded succeeded
 *       400:
 *         description: Invalid passthrough received
 *       404:
 *         description: Invalid request ID received
 */
router.post('/:companyId/changed', async (req, res) => {
  const {correlationId, optIn, error} = req.body;

  // eslint-disable-next-line no-nested-ternary
  const status = error
    ? STATUSES.ERROR
    : optIn
    ? USE_CASE_STATUSES.OPT_IN
    : USE_CASE_STATUSES.OPT_OUT;

  await updateRequest({correlationId, error, status});
  res.status(204).send();
});

export default router;
