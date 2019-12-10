import get from 'lodash/get';
import uniq from 'lodash/uniq';
import {getAllByCompanyId} from '../models/third-party-integrations';

import {getActionHandlers as getTrelloHandlers} from './trello';
import {getActionHandlers as getSalesforceHandlers} from './salesforce';
import {getActionHandlers as getWebhookHandlers} from './webhooks';
import {getActionHandlers as getHubspotHandlers} from './hubspot';

const providers = {
  trello: getTrelloHandlers(),
  salesforce: getSalesforceHandlers(),
  webhooks: getWebhookHandlers(),
  hubspot: getHubspotHandlers(),
};

export async function getActionProviders(companyId, action) {
  const settings = await getAllByCompanyId(companyId);

  const actionProvidersSettings = settings
    .filter(s => s.action === action) // we have settings for this action
    .filter(s => get(providers, [s.serviceName, action])); // we have implementations for this provider

  if (actionProvidersSettings.length === 0) {
    throw new Error(`Couldnt find an integration that handles ${action}`);
  }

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

  const results = actionProviders
    .map(provider => get(providers, [provider, action]))
    .map(handler => handler(params));

  return Promise.all(results);
}
