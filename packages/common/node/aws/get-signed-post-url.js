import {S3} from 'aws-sdk';

/**
 *
 * @param {{
 * awsCredentials?: {
 *   accessKeyId: string
 *   secretAccessKey: string
 * }
 * Bucket: string
 * ContentLength: number
 * ContentType: string
 * Expires: number
 * Key: string
 * acl: 'private'|'public-read'
 * metadata: {[x: string]: string}
 * }} param0
 */
export default function getSignedPost({
  awsCredentials,
  Bucket,
  ContentLength,
  ContentType,
  Expires,
  Key,
  acl = 'private',
  metadata = {},
}) {
  const params = {
    Bucket,
    Expires,
    Fields: {
      key: Key,
      acl,
      'content-type': ContentType,
      ...metadata,
    },
    // weird (and only) way to make a content-length equality in amz
    Conditions: [['content-length-range', ContentLength, ContentLength]],
  };

  const s3 = new S3({
    region: 'eu-central-1',
    params: {Bucket},
    sslEnabled: true,
    computeChecksums: true,
    ...(awsCredentials || {}),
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
}
