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

const handlers = {
  salesforce: salesforce.openTask,
  trello: trello.openTicket,
};

export default async function cosmosNewRequestOkHandler({
  body: {requestId, userId, companyId, type, payload},
  correlationId,
}) {
  const serviceName = await getTicketIntegrationService({
    companyId,
    action: type,
  });

  const method = handlers[serviceName];
  if (!method) {
    throw new Error(`No settings found for serviceName: ${serviceName}`);
  }

  await method({
    action: type,
    companyId,
    requestId,
    userId,
    dataPoints: payload && payload.dataPointGroupIds,
    lookupData: payload && payload.lookupData,
    correlationId,
  });
}
