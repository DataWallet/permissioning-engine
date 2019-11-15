import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

import * as hubspot from '../providers/hubspot';

export default async function cosmosUserChoiceChangeOKHandler(
  msg,
  {accept, reject},
  {log},
) {
  const report = CosmosUserChoiceChangeOk.validate(msg);

  if (report.hasErrors) {
    const errorMessage = `Invalid CosmosUserChoiceChangeOk message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const data = CosmosUserChoiceChangeOk.parse(msg);

  await hubspot.syncContact(data);

  accept();
}
