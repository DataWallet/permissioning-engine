import differenceInDays from 'date-fns/differenceInDays';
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

async function getActionProviders(companyId, action) {
  const settings = await getAllByCompanyId(companyId);

  const actionProvidersSettings = settings
    .filter(s => s.action === action) // we have settings for this action
    .filter(s => get(handlers, [s.serviceName, action])); // we have implementations for this provider

  return uniq(actionProvidersSettings.map(s => s.serviceName));
}

const TRIAL_LENGTH_DAYS = 7;
// TODO: this will move to maybe the models/company.js file
async function isTrialExpired(companyId) {
  const company = await findById(companyId);
  return (
    Math.abs(differenceInDays(company.createdAt, new Date())) >
    TRIAL_LENGTH_DAYS
  );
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
  const [actionProviders, trialExpired] = await Promise.all([
    getActionProviders(companyId, action),
    isTrialExpired(companyId),
  ]);
  if (actionProviders.length === 0 || trialExpired) {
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
