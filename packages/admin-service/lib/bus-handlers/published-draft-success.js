import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import uploadJSON from '@datawallet/common/node/aws/upload-json';
import {isLive} from '@datawallet/constants/environment';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {aws} from '../config';
import {findById} from '../models/company';

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

export default async function cosmosPublishDraftSuccessHandler(
  message,
  {accept, reject},
  {log},
) {
  const report = PublishedDraftSuccess.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid PublishedDraftSuccess message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  accept();

  const {companyId} = PublishedDraftSuccess.parse(message);

  const company = await findById(companyId);
  await Promise.all([
    uploadJSON({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      Key: WELL_KNOWN_COMPANY_URLS.personalization(companyId),
      json: company.personalization,
    }),
    uploadJSON({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      Key: WELL_KNOWN_COMPANY_URLS.publicData(companyId),
      json: company.settings,
    }),
  ]);
}
