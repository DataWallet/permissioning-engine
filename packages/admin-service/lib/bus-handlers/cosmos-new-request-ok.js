import {addDays} from 'date-fns';

import {daysToFullfill} from '@datawallet/common/shared/ccpa-min-requirements';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

import {runActionProviders} from '../providers';
import {createRequest} from '../models/user-activity';
import {getAll} from '../models/data-point-groups';

export default async function cosmosNewRequestOkHandler(
  msg,
  {accept, reject},
  {log},
) {
  const report = CosmosNewRequestOk.validate(msg);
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
    companyId,
    correlationId,
    payload,
    requestId,
    type,
    userId,
    txDetails,
  } = CosmosNewRequestOk.parse(msg);
  const {hash} = txDetails;
  const allDataPointGroups = await getAll({companyId});
  if (
    Array.isArray(payload.dataPointGroupIds) &&
    payload.dataPointGroupIds[0] === '*'
  ) {
    payload.dataPointGroupIds = allDataPointGroups.map(x => x.id);
  }

  const request = await createRequest({
    requestId,
    userId,
    companyId,
    correlationId,
    action: type,
    dataPointGroupIds: payload.dataPointGroupIds,
    lookupData: payload.lookupData,
    email: payload.email,
    txHash: hash,
    dueDate: addDays(new Date(), daysToFullfill(type)),
  });

  let dataPoints = [];
  if (Array.isArray(payload.dataPointGroupIds)) {
    dataPoints = allDataPointGroups.filter(x =>
      payload.dataPointGroupIds.includes(x.id),
    );
  }

  try {
    await runActionProviders(companyId, type, {
      companyId,
      correlationId,
      dataPoints,
      lookupData: payload.lookupData,
      email: payload.email,
      requestId,
      action: type,
      userId,
      dueDate: request.dueDate,
    });
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
