import {Router} from 'express';
import {isLive} from '@datawallet/constants/environment';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {
  getSignedPost,
  getS3FileInfo,
  deleteFile,
} from '@datawallet/common/node/aws';
import {DATA_UPLOAD_HOLDING_BUCKET} from '@datawallet/constants/urls';
import {aws} from '../config';
import {getOne} from '../models/requests';

const router = Router();

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

router.get(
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

    let request;
    try {
      request = await getOne(requestId);
    } catch (e) {
      // noop, it's just a malformed uuid
    }

    if (!request) {
      next({
        code: 404,
        message: 'Notfound',
      });
      return;
    }
    const {companyId, publicKey} = request;

    const info = await getS3FileInfo({
      awsCredentials,
      Bucket: DATA_UPLOAD_HOLDING_BUCKET,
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
      publicKey,
      ...publicFileInfo,
    });
  }),
);

router.post(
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
    const {
      ContentType,
      sha512,
      lastModifiedAt,
      EncryptedContentLength,
    } = req.body;

    const signedPost = await getSignedPost({
      awsCredentials,
      Bucket: DATA_UPLOAD_HOLDING_BUCKET,
      ContentLength: EncryptedContentLength,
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

router.delete(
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
      Bucket: DATA_UPLOAD_HOLDING_BUCKET,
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
      Bucket: DATA_UPLOAD_HOLDING_BUCKET,
      Key: requestId,
    });

    res.status(204).send();
  }),
);

export default router;
