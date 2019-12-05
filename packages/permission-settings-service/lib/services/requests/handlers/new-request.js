import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {updateTxDetails} from '../models/request';

export default async function handleNewRequest(
  message,
  {accept, reject},
  {log},
) {
  const report = CosmosNewRequestOk.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid CosmosNewRequestOk message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const {requestId, txDetails} = CosmosNewRequestOk.parse(message);

  try {
    await updateTxDetails({requestId, txDetails});
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
