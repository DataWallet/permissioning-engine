import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

export default async function handleChoiceChange(
  message,
  {accept, reject},
  {log},
) {
  const report = CosmosUserChoiceChangeOk.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid CosmosUserChoiceChangeOk message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  // eslint-disable-next-line no-unused-vars
  const txData = CosmosUserChoiceChangeOk.parse(message);

  try {
    // TODO: SAVE THE TX DATA SOMEWHERE
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
