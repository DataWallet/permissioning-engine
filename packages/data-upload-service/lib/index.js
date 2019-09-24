// eslint-disable-next-line import/order
import {server, aws} from './config';

import bodyParser from 'body-parser';
import cors from 'cors';
import express from 'express';
import logger from 'morgan';
import debug from 'debug';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import errorHandler from '@datawallet/common/node/express-middleware/error-handler';
import {
  getSignedPost,
  getS3FileInfo,
  deleteFile,
} from '@datawallet/common/node/aws';
import {isLive} from '@datawallet/constants/environment';
import {DATA_UPLOAD_BUCKET} from '@datawallet/constants/urls';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

const routes = {}; // todo

const app = express();

const log = debug('data-upload-service:index');

app.use(
  logger(
    ':remote-addr :method :url :status :res[content-length] - :response-time ms',
    {
      skip: req => req.method === 'OPTIONS',
    },
  ),
);
app.use(bodyParser.json());

app.use(
  cors({
    origin: server.frontendURL,
  }),
);

app.options(
  '*',
  cors({
    origin: server.frontendURL,
  }),
);
// health check
app.get('/', (_, res) => res.status(200).send());

app.get(
  '/:requestId',
  wrapRoute(async (req, res, next) => {
    const {requestId} = req.params;
    if (!requestId) {
      next({
        code: 404,
        message: 'Notfound',
      });
      return;
    }

    // here get the companyId that matches the requestId from the db
    const companyId = await Promise.resolve(
      'fbf4cf34-b76b-45bb-b4bf-864ace4adc23',
    );

    const info = await getS3FileInfo({
      awsCredentials,
      Bucket: DATA_UPLOAD_BUCKET,
      Key: requestId,
    });

    const publicFileInfo = info
      ? {
          contentType: info.ContentType,
          uploadedAt: info.LastModified,
          sha512: info.Metadata.sha512,
          lastModifiedAt: info.Metadata.lastmodifiedat, // AWS doesnt keep capital letters in metadata fields?
        }
      : {};

    res.json({
      companyId,
      ...publicFileInfo,
    });
  }),
);

app.post(
  '/:requestId',
  wrapRoute(async (req, res, next) => {
    const {requestId} = req.params;
    if (!requestId) {
      next({
        code: 404,
        message: 'Notfound',
      });
      return;
    }
    const SIGNED_URL_EXPIRY = 600; // 10 minutes
    const {ContentLength, ContentType, sha512, lastModifiedAt} = req.body;

    const signedPost = await getSignedPost({
      awsCredentials,
      Bucket: DATA_UPLOAD_BUCKET,
      ContentLength,
      ContentType,
      Expires: SIGNED_URL_EXPIRY,
      Key: requestId,
      acl: 'private',
      metadata: {
        'x-amz-meta-sha512': sha512,
        'x-amz-meta-lastModifiedAt': new Date(lastModifiedAt).toISOString(),
      },
    });

    // TODO: save Key in db for 10 SIGNED_URL_EXPIRY seconds
    res.json({signedPost});
  }),
);

app.delete(
  '/:requestId',
  wrapRoute(async (req, res, next) => {
    const {requestId} = req.params;
    const sha512 = req.headers['x-dw-sha512'];
    if (!requestId) {
      next({
        code: 404,
        message: 'Notfound',
      });
      return;
    }
    const info = await getS3FileInfo({
      awsCredentials,
      Bucket: DATA_UPLOAD_BUCKET,
      Key: requestId,
    });

    if (!info || !sha512 || info.Metadata.sha512 !== sha512) {
      next({
        code: 403,
        message: 'Forbidden',
      });
      return;
    }

    await deleteFile({
      awsCredentials,
      Bucket: DATA_UPLOAD_BUCKET,
      Key: requestId,
    });

    res.status(204).send();
  }),
);

Object.keys(routes).forEach(routeName => {
  app.use(`/${routeName}`, routes[routeName]);
});
app.use('*', (req, res, next) => {
  next({
    code: 404,
    message: 'Not found',
  });
});

app.use(errorHandler(log));

app.set('port', server.port);
app.listen(app.get('port'), () => {
  log(`Server is running on port ${app.get('port')}`);
});
