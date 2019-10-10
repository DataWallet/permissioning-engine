import {S3} from 'aws-sdk';

const DAY = 60 * 60 * 24;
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
export default async function getS3FileDownloadURL({
  awsCredentials,
  Bucket,
  Key,
}) {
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

    if (!head) {
      throw new Error('File not found');
    }

    return s3.getSignedUrl('getObject', {
      Bucket,
      Key,
      // Presigning does not support expiry time greater than a week with SigV4 signing.
      Expires: 7 * DAY, // TODO: is this ok?
    });
  } catch (e) {
    throw new Error('File not found');
  }
}
