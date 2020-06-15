import debugConfig from 'debug';
import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import {
  getAllByCompanyIdAndServiceName as getSettingsFromDb,
  saveSettings as saveSettingsToDb,
  removeSettings,
} from '../../models/third-party-integrations';
import getCredentials from './credentials';
import fetchSalesforce from './fetch';
import {
  create as createPendingRequest,
  getByRequestId,
} from '../../models/pending-requests';
import {
  findAllByCompanyIdAndServiceName as getWebhookFromDb,
  removeWebhook,
} from '../../models/webhooks';
import {TASK_SUFFIX, getStatuses, buildDescription} from './helpers';
import {deleteOBM, deleteRule, setupWebhook} from './webhook';
import {updateRequest} from '../../models/user-activity';

export const PROVIDER_NAME = 'salesforce';
export const requiredSettings = {
  [ACTIONS.DOWNLOAD]: ['taskPrefix', 'initialStatus', 'finalStatus'],
  [ACTIONS.DELETE]: ['taskPrefix', 'initialStatus', 'finalStatus'],
  [ACTIONS.LOOKUP]: [
    'taskPrefix',
    'initialStatus',
    'successStatus',
    'failureStatus',
  ],
  [ACTIONS.DO_NOT_SELL]: ['taskPrefix', 'initialStatus', 'finalStatus'],
  [ACTIONS.RECTIFY]: ['taskPrefix', 'initialStatus', 'finalStatus'],
};
const log = debugConfig(`admin-service:${PROVIDER_NAME}`);

export async function saveSettings({
  companyId,
  requestType,
  taskPrefix,
  initialStatus,
  finalStatus,
  successStatus,
  failureStatus,
}) {
  if (!Object.values(ACTIONS).includes(requestType)) {
    throw new Error(`Invalid action ${requestType}`);
  }

  const [webhook] = await getWebhookFromDb(companyId, PROVIDER_NAME);
  if (!webhook) {
    await setupWebhook(companyId);
  }

  return saveSettingsToDb({
    companyId,
    action: requestType,
    serviceName: PROVIDER_NAME,
    settings: {
      taskPrefix,
      initialStatus,
      finalStatus,
      successStatus,
      failureStatus,
    },
  });
}

/**
 *
 * @param {{
 * action: import('@datawallet/constants/cosmos').Action
 * requestId: string
 * companyId: string
 * userId: string
 * dataPoints: import('../../models/data-point-groups').DataPointGroups[]
 * lookupData?: {
 *    emails: string[]
 *    phones:[],
 *    addresses: any[]
 *    identity: {
 *      firstName: string
 *      lastName: string
 *      middleNames: string
 *    }
 * }
 * correlationId: string
 * dueDate: Date
 * }} param0
 */
export async function openTask({
  action,
  userId,
  companyId,
  requestId,
  dataPoints,
  lookupData,
  correlationId,
  dueDate,
}) {
  if (!Object.values(ACTIONS).includes(action)) {
    throw new Error(`Invalid action ${action}`);
  }

  const [{accessToken, tokenInfo}, allSettings, statuses] = await Promise.all([
    getCredentials({companyId}),
    getSettingsFromDb(companyId, 'salesforce'),
    getStatuses({companyId}),
  ]);
  const actionSettings = allSettings.find(s => s.action === action);

  if (!actionSettings) {
    // todo what do we do?
    throw new Error('TODO: no settings found');
  }

  const params = {
    Subject: `${TASK_SUFFIX}[${actionSettings.settings.taskPrefix}]: ${requestId}`,
    Status: actionSettings.settings.initialStatus,
    ActivityDate: dueDate,
    Description: await buildDescription({
      action,
      userId,
      requestId,
      dataPoints,
      lookupData,
    }),
  };

  const request = await getByRequestId(requestId);
  if (request) {
    log('request already exists, ignoring');
    return;
  }

  const {id: externalId, errors, success} = await fetchSalesforce({
    path: `${tokenInfo.urls.sobjects}Task`,
    accessToken,
    fetchOptions: {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(params),
    },
  });

  if (!success) {
    const error = errors.join(', ');
    throw new Error(error);
  }

  await createPendingRequest({
    correlationId,
    externalId,
    serviceName: PROVIDER_NAME,
    requestId,
    companyId,
    userId,
    metadata: {
      action,
      dataPointGroupIds: dataPoints.map(x => x.id),
      lookupData,
      last_status: statuses.find(
        x => x.name === actionSettings.settings.initialStatus,
      ).id,
    },
  });

  await updateRequest({
    correlationId,
    externalId,
    status: STATUSES.PENDING,
    metadata: {
      serviceName: PROVIDER_NAME,
    },
  });
}

export async function removeIntegration({companyId, action}) {
  await removeSettings({
    companyId,
    serviceName: PROVIDER_NAME,
    action,
  });

  const remainingIntegrations = await getSettingsFromDb(
    companyId,
    PROVIDER_NAME,
  );
  if (remainingIntegrations.length === 0) {
    const [{accessToken, tokenInfo}, [{thirdPartyId}]] = await Promise.all([
      getCredentials({companyId}),
      getWebhookFromDb(companyId, PROVIDER_NAME),
    ]);
    const {obm, rule} = JSON.parse(thirdPartyId);
    await Promise.all([
      deleteOBM(obm.id, {accessToken, tokenInfo}),
      deleteRule(rule.id, {accessToken, tokenInfo}),
      removeWebhook(companyId, PROVIDER_NAME, '*', false),
    ]);
  }
}

export const getActionHandlers = () => ({
  [ACTIONS.DOWNLOAD]: openTask,
  [ACTIONS.DELETE]: openTask,
  [ACTIONS.LOOKUP]: openTask,
});

export {getStatuses};
