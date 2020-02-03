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

const handlers = {
  trello: trello.getActionHandlers(),
  salesforce: salesforce.getActionHandlers(),
  webhooks: webhooks.getActionHandlers(),
  hubspot: hubspot.getActionHandlers(),
};

export {trello, salesforce, webhooks, hubspot};

export async function getActionProviders(companyId, action) {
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
 * @param {string} action
 * @param {object} params
 *
 * @returns {Promise<any[]>}
 */
export async function runActionProviders(companyId, action, params) {
  const actionProviders = await getActionProviders(companyId, action);
  if (actionProviders.length === 0) {
    await createWaitingAction({
      companyId,
      action,
      correlationId: params.correlationId,
      userId: params.userId,
      payload: params,
    });
    return null;
  }

  const results = actionProviders
    .map(provider => get(handlers, [provider, action]))
    .map(handler => handler(params));

  return Promise.all(results);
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
