import {S3} from 'aws-sdk';
import {EMAIL_TEMPLATE_BUCKET} from '@datawallet/constants/urls';

/**
 *
 * @param {{
 * awsCredentials?: {
 *   accessKeyId: string
 *   secretAccessKey: string
 * }
 * Key: string
 * }} param0
 */
export default async function getEmailTemplateFromS3({awsCredentials, Key}) {
  const s3 = new S3({
    region: 'eu-central-1',
    params: {Bucket: EMAIL_TEMPLATE_BUCKET},
    sslEnabled: true,
    ...(awsCredentials || {}),
  });

  try {
    const file = await s3
      .getObject({
        Key,
        Bucket: EMAIL_TEMPLATE_BUCKET,
      })
      .promise();
    return file.Body.toString();
  } catch (e) {
    throw new Error('File not found');
  }
}
