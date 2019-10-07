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
export default async function getS3FileInfo({awsCredentials, Bucket, Key}) {
  const s3 = new S3({
    region: 'eu-central-1',
    params: {Bucket},
    sslEnabled: true,
    computeChecksums: true,
    ...(awsCredentials || {}),
  });

  try {
    const head = await s3
      .headObject({
        Bucket,
        Key,
      })
      .promise();
    return head;
  } catch (e) {
    return null;
  }
}
