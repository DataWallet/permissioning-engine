import {S3} from 'aws-sdk';
import findDistribution from './find-distribution';
import createInvalidation from './create-invalidation';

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
 * invalidate?: boolean
 * }} param0
 */
export default async function uploadJSON({
  awsCredentials,
  Bucket,
  Key,
  json,
  invalidate = false,
}) {
  const s3 = new S3({
    region: 'eu-central-1',
    params: {Bucket},
    sslEnabled: true,
    computeChecksums: true,
    ...(awsCredentials || {}),
  });

  await s3
    .putObject({
      Bucket,
      Key,
      ACL: 'public-read',
      Body: Buffer.from(JSON.stringify(json, null, 2), 'utf-8'),
      ContentType: 'application/json',
    })
    .promise();

  if (invalidate) {
    const distribution = await findDistribution(Bucket);
    if (!distribution) {
      throw new Error(`Failed to find distribution for bucket: ${Bucket}`);
    }
    createInvalidation(distribution.Id, Key);
  }
}
