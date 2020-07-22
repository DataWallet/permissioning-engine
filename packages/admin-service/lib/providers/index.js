import get from 'lodash/get';
import uniq from 'lodash/uniq';
import {getAllByCompanyId} from '../models/third-party-integrations';

import * as trello from './trello';
import * as salesforce from './salesforce';
import * as webhooks from './webhooks';
import * as hubspot from './hubspot';
import {
  createWaitingAction,
  getWaitingActions,
  deleteWaitingActions,
} from '../models/waiting-actions';
import {findById} from '../models/company';

const handlers = {
  trello: trello.getActionHandlers(),
  salesforce: salesforce.getActionHandlers(),
  webhooks: webhooks.getActionHandlers(),
  hubspot: hubspot.getActionHandlers(),
};

export {trello, salesforce, webhooks, hubspot};

/**
 * For a given company and action type, get the connected providers
 *
 * @param {string} companyId
 * @param {import('@datawallet/constants/cosmos').Action} action
 *
 * @returns {Promise<Array<keyof handlers>>}
 */
async function getActionProviders(companyId, action) {
  const settings = await getAllByCompanyId(companyId);

  const actionProvidersSettings = settings
    .filter(s => s.action === action) // we have settings for this action
    .filter(s => get(handlers, [s.serviceName, action])); // we have implementations for this provider

  return uniq(actionProvidersSettings.map(s => s.serviceName));
}

/**
 * For a given company and action type, run the available handlers implemented in our integrations
 *
 * @param {string} companyId
 * @param {import('@datawallet/constants/cosmos').Action} action
 * @param {object} params
 *
 * @returns {Promise<any[]>}
 */
export async function runActionProviders(companyId, action, params) {
  const [actionProviders, company] = await Promise.all([
    getActionProviders(companyId, action),
    findById(companyId),
  ]);
  if (actionProviders.length === 0 || !company.integrationsActive) {
    await createWaitingAction({
      companyId,
      action,
      origin: params.origin,
      correlationId: params.correlationId,
      userId: params.userId,
      payload: params,
    });
    return;
  }

  const results = actionProviders
    .map(provider => get(handlers, [provider, action]))
    .map(handler => handler(params));

  try {
    await Promise.all(results);
  } catch (e) {
    await createWaitingAction({
      companyId,
      action,
      origin: params.origin,
      correlationId: params.correlationId,
      userId: params.userId,
      payload: params,
    });
  }
}

export async function runWaitingActions(companyId, action) {
  const waitingActions = await getWaitingActions({companyId, action});
  await Promise.all(
    waitingActions.map(a => runActionProviders(companyId, action, a.payload)),
  );
  await deleteWaitingActions({
    correlationIds: waitingActions.map(a => a.correlationId),
  });
}
