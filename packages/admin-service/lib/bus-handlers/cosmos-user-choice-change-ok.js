import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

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

  const {email} = CosmosUserChoiceChangeOk.parse(msg);

  log.debug(`User email is: ${email}`);

  accept();
}
