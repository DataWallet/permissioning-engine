import {S3} from 'aws-sdk';
import {EMAIL_TEMPLATE_BUCKET as Bucket} from '@datawallet/constants/urls';
import getS3FileInfo from './get-s3-file-info';
/**
 *
 * @param {{
 * awsCredentials?: {
 *   accessKeyId: string
 *   secretAccessKey: string
 * }
 * directory: string
 * fileName: string
 * companyId?: string
 * }} param0
 */
export default async function getEmailTemplateFromS3({
  awsCredentials,
  directory,
  fileName,
  companyId = null,
}) {
  const s3 = new S3({
    region: 'eu-central-1',
    params: {Bucket},
    sslEnabled: true,
    ...(awsCredentials || {}),
  });

  const monorepoDirectory = 'permissioning-engine';
  const KeyWithCompanyId = companyId
    ? `${monorepoDirectory}/${directory}/${companyId}/${fileName}`
    : null;
  const KeyDefault = `${monorepoDirectory}/${directory}/${companyId}/${fileName}`;

  const companySpecificTemplate = companyId
    ? await getS3FileInfo({
        awsCredentials,
        Key: KeyWithCompanyId,
        Bucket,
      })
    : null;

  if (!companySpecificTemplate) {
    const defaultTemplate = await getS3FileInfo({
      awsCredentials,
      Key: KeyDefault,
      Bucket,
    });

    if (!defaultTemplate) {
      throw new Error(
        `File not found with key=${KeyWithCompanyId} or key=${KeyDefault}`,
      );
    }
  }

  const Key = companySpecificTemplate ? KeyWithCompanyId : KeyDefault;
  const file = await s3
    .getObject({
      Key,
      Bucket,
    })
    .promise();
  return file.Body.toString();
}
