import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {updateDraft} from '../models/draft';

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

  const {
    draft: {draftId},
    txDetails,
  } = PublishedDraftSuccess.parse(message);

  // await Promise.all([
  //   uploadJSON({
  //     awsCredentials,
  //     Bucket: BRAND_S3_BUCKET,
  //     Key: WELL_KNOWN_COMPANY_URLS.personalization(companyId),
  //     json: personalization,
  //     invalidate: true,
  //   }),
  //   uploadJSON({
  //     awsCredentials,
  //     Bucket: BRAND_S3_BUCKET,
  //     Key: WELL_KNOWN_COMPANY_URLS.publicData(companyId),
  //     json: settings,
  //     invalidate: true,
  //   }),
  // ]);

  await updateDraft({
    id: draftId,
    txDetails,
    restoredAt: new Date(),
    error: null,
  });

  accept();
}
