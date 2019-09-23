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
 * json: {[x: string]: any}
 * }} param0
 */
export default async function uploadJSON({awsCredentials, Bucket, Key, json}) {
  const s3 = new S3({
    region: 'eu-central-1',
    params: {Bucket},
    sslEnabled: true,
    computeChecksums: true,
    ...(awsCredentials || {}),
  });

  try {
    await s3
      .putObject({
        Bucket,
        Key,
        ACL: 'public-read',
        Body: Buffer.from(JSON.stringify(json, null, 2), 'utf-8'),
        ContentType: 'application/json',
      })
      .promise();
  } catch (e) {
    // noop
  }
}
