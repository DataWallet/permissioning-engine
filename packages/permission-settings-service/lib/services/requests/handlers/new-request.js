import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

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

  // eslint-disable-next-line no-unused-vars
  const txData = CosmosNewRequestOk.parse(message);

  try {
    // TODO: DO SOMETHING WITH TX DATA
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
