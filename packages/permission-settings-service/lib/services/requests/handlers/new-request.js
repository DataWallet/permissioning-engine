import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {STATUSES} from '@datawallet/constants/cosmos';
import {createActivityRow} from '../../activity/models/activity';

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

  const {
    requestId,
    userId,
    payload: {dataPointGroupIds},
    type,
    txDetails,
  } = CosmosNewRequestOk.parse(message);

  try {
    await createActivityRow({
      userId,
      payload: {
        dataPointGroupIds,
        type,
        requestId,
        status: STATUSES.PENDING,
      },
      txDetails,
    });
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
