import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {ACTIONS} from '@datawallet/constants/cosmos';

import {runActionProviders} from '../providers';
import {createChoice} from '../models/user-activity';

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

  const {
    companyId,
    correlationId,
    optIn,
    txDetails,
    choosableId,
    choosableType,
    userId,
    email,
    choiceId,
  } = CosmosUserChoiceChangeOk.parse(msg);
  const {hash} = txDetails;

  let choice;
  try {
    choice = await createChoice({
      userId,
      companyId,
      correlationId,
      choosableId,
      choosableType,
      optIn,
      txHash: hash,
    });
  } catch (e) {
    console.log(JSON.stringify(msg)); // eslint-disable-line
    console.log(e); // eslint-disable-line
  }

  if (choice) {
    try {
      await runActionProviders(companyId, ACTIONS.PERMISSIONS, {
        companyId,
        correlationId,
        optIn,
        txDetails,
        choosableId,
        choosableType,
        userId,
        email,
        choiceId,
      });
    } catch (e) {
      log.error(e);
      return;
    }
  }

  accept();
}
