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

    return s3.getSignedUrlPromise('getObject', {
      Bucket,
      Key,
      Expires: 60 * 60 * 24, // 1 day TODO: is this ok?
    });
  } catch (e) {
    console.log(e);
    throw new Error('File not found');
  }
}
