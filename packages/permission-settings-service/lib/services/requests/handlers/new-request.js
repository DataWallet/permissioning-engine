import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {STATUSES} from '@datawallet/constants/cosmos';
import {updateTxDetails, getRequest, createRequest} from '../models/request';
import {createIfNotExists} from '../../user/models/user';
import {getDataPointGroups} from '../../use-cases/models/data-point-group';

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
    txDetails,
    companyId,
    userId,
    type: action,
  } = CosmosNewRequestOk.parse(message);

  await createIfNotExists({userId});

  let request = await getRequest(requestId);
  if (!request) {
    // a lookup request with intent == action
    const allDPGs = await getDataPointGroups({companyId});
    request = await createRequest({
      requestId,
      userId,
      status: STATUSES.PENDING,
      action,
      dataPointGroupIds: allDPGs.map(x => x.id),
      txDetails,
    });
  } else {
    await updateTxDetails({requestId, txDetails});
  }

  accept();
}
