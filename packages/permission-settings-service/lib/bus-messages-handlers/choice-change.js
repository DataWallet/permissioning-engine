import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {updateTxDetails} from '../models/choice';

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

  const {choiceId, txDetails} = CosmosUserChoiceChangeOk.parse(message);

  try {
    await updateTxDetails({
      choiceId,
      txDetails,
    });
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
