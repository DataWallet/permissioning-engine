import {USE_CASE_STATUSES} from '@datawallet/constants/cosmos';
import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {createActivityRow} from '../../activity/models/activity';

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

  const {
    optIn,
    txDetails,
    useCaseId,
    useCaseName,
    userId,
  } = CosmosUserChoiceChangeOk.parse(message);

  try {
    await createActivityRow({
      userId,
      payload: {
        useCaseId,
        useCase: useCaseName,
        status: optIn ? USE_CASE_STATUSES.OPT_IN : USE_CASE_STATUSES.OPT_OUT,
      },
      txDetails,
    });
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
