import {S3} from 'aws-sdk';

/**
 *
 * @param {{
 * awsCredentials?: {
 *   accessKeyId: string
 *   secretAccessKey: string
 * }
 * Bucket: string
 * Key: string
 * }} param0
 */
export default async function deleteFile({awsCredentials, Bucket, Key}) {
  const s3 = new S3({
    region: 'eu-central-1',
    params: {Bucket},
    sslEnabled: true,
    computeChecksums: true,
    ...(awsCredentials || {}),
  });

  try {
    await s3
      .deleteObject({
        Bucket,
        Key,
      })
      .promise();
  } catch (e) {
    // noop
  }
}
