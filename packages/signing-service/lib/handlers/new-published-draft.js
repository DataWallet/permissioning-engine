/* eslint-disable react-hooks/rules-of-hooks */
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {
  NewPublishedDraft,
  PublishedDraftSuccess,
} from '@datawallet/bus-stop/lib/messages/draft';

export default async function handleNewPublishedDraft(
  message,
  {accept, reject},
  {log, send},
) {
  const report = NewPublishedDraft.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid NewPublishedDraft message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    log.debug(JSON.stringify(message, null, 2));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const draft = NewPublishedDraft.parse(message);
  const txDetails = {hash: 'No blockchain changes were necessary'};
  await send(PublishedDraftSuccess.serialize({draft, txDetails}));

  accept();
}
