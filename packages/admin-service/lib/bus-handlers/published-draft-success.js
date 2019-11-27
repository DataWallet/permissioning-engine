import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import uploadJSON from '@datawallet/common/node/aws/upload-json';
import {isLive} from '@datawallet/constants/environment';
import {updateCurrentDraft} from '../models/draft';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {aws} from '../config';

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

  const {
    companyId,
    personalization,
    settings,
    txDetails,
  } = PublishedDraftSuccess.parse(message);

  await Promise.all([
    uploadJSON({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      Key: WELL_KNOWN_COMPANY_URLS.personalization(companyId),
      json: personalization,
      invalidate: true,
    }),
    uploadJSON({
      awsCredentials,
      Bucket: BRAND_S3_BUCKET,
      Key: WELL_KNOWN_COMPANY_URLS.publicData(companyId),
      json: settings,
      invalidate: true,
    }),
  ]);

  updateCurrentDraft({
    companyId,
    txDetails,
    restoredAt: new Date().toLocaleDateString(),
    error: null,
  });
}
