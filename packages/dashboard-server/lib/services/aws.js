import {S3} from 'aws-sdk';
import {isLive} from '@datawallet/constants/environment';
import {aws} from '../config';

const additionalOptions = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

// eslint-disable-next-line import/prefer-default-export
export const getSignedPost = function getSignedPost({
  Bucket,
  ContentLength,
  ContentType,
  Expires,
  Key,
  acl = 'private',
}) {
  const params = {
    Bucket,
    Expires,
    Fields: {
      key: Key,
      acl,
      'content-type': ContentType,
    },
    // weird (and only) way to make a content-length equality in amz
    Conditions: [['content-length-range', ContentLength, ContentLength]],
  };

  const s3 = new S3({
    region: 'eu-central-1',
    params: {Bucket},
    sslEnabled: true,
    computeChecksums: true,
    ...additionalOptions,
  });

  return new Promise((resolve, reject) => {
    s3.createPresignedPost(params, (err, data) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(data);
    });
  });
};
