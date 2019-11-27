import {PublishedDraftError} from '@datawallet/bus-stop/lib/messages/draft';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {updateCurrentDraft} from '../models/draft';

export default async function cosmosPublishDraftErrorHandler(
  message,
  {accept, reject},
  {log},
) {
  const report = PublishedDraftError.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid PublishedDraftError message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  accept();

  const {draft, error} = PublishedDraftError.parse(message);
  await updateCurrentDraft({
    companyId: draft.companyId,
    error,
    txDetails: null,
    restoredAt: new Date().toLocaleDateString(),
  });
}
