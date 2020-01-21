import {S3} from 'aws-sdk';

/**
 *
 * @param {{
 * awsCredentials?: {
 *   accessKeyId: string
 *   secretAccessKey: string
 * }
 * SrcBucket: string
 * SrcKey: string
 * DestBucket: string
 * DestKey: string
 * }} param0
 */
export default async function moveFile({
  awsCredentials,
  SrcBucket,
  SrcKey,
  DestBucket,
  DestKey,
}) {
  const s3 = new S3({
    region: 'eu-central-1',
    sslEnabled: true,
    computeChecksums: true,
    ...(awsCredentials || {}),
  });

  const copyParams = {
    CopySource: `/${SrcBucket}/${SrcKey}`,
    Bucket: DestBucket,
    Key: DestKey,
  };

  await s3.copyObject(copyParams).promise();
  console.log('copied');
  await s3.deleteObject({Bucket: SrcBucket, Key: SrcKey}).promise();
  console.log('deleted');
}
