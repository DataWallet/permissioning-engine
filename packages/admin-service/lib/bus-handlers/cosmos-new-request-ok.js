import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {getAllByCompanyId} from '../models/third-party-integrations';

import * as trello from '../providers/trello';
import * as salesforce from '../providers/salesforce';

/**
 *
 * @param {{
 * companyId: string
 * action: import('@datawallet/constants/cosmos').Action
 * }} param0
 *
 * @typedef {'trello'|'salesforce'} Provider
 * @returns {Promise<Provider>}
 */
async function getTicketIntegrationService({companyId, action}) {
  const settings = await getAllByCompanyId(companyId);

  // TODO: make that better
  if (settings.some(x => x.serviceName === 'trello' && x.action === action)) {
    return 'trello';
  }
  if (settings.some(x => x.serviceName === 'salesforce')) {
    return 'salesforce';
  }

  throw new Error(`Couldnt find an integration that handles ${action}`);
}

const DEFAULT_HANDLERS = {
  salesforce: salesforce.openTask,
  trello: trello.openTicket,
};

export default async function cosmosNewRequestOkHandler(
  msg,
  {accept, reject},
  {log},
  handlers = DEFAULT_HANDLERS,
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
  } = CosmosNewRequestOk.parse(msg);

  let serviceName;
  try {
    serviceName = await getTicketIntegrationService({
      companyId,
      action: type,
    });
  } catch (e) {
    log.error(e);
    accept();
    return;
  }

  const method = handlers[serviceName];
  if (!method) {
    log.error(new Error(`No settings found for serviceName: ${serviceName}`));
    accept();
    return;
  }

  try {
    await method({
      action: type,
      companyId,
      requestId,
      userId,
      dataPoints: payload && payload.dataPointGroupIds,
      lookupData: payload && payload.lookupData,
      correlationId,
    });
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
