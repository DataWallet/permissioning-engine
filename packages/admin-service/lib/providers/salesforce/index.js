import debugConfig from 'debug';
import addDays from 'date-fns/addDays';
import {ACTIONS, ACTION_NOUNS} from '@datawallet/constants/cosmos';
import {DATA_UPLOAD_FRONT_END_URL} from '@datawallet/constants/urls';
import {
  getAllByCompanyIdAndServiceName as getSettingsFromDb,
  saveSettings as saveSettingsToDb,
} from '../../models/third-party-integrations';
import getCredentials from './credentials';
import fetchSalesforce from './fetch';
import {TASK_SUFFIX} from './webhook';
import renderTemplate from '../templates/render';
import {
  create as createPendingRequest,
  getByRequestId,
} from '../../models/pending-requests';

export const PROVIDER_NAME = 'salesforce';
const DUE_DAYS = 45;
const log = debugConfig(`admin-service:${PROVIDER_NAME}`);

export function formatSalesforceDescription(string) {
  // add an invisible character to prevent trimmage from stoopid salesforce.
  return string.replace(/\n$/gm, `\n${String.fromCharCode(10240)}`);
}

/**
 * @param {{companyId: string}} param0
 * @returns {Promise<{id: string, name: string}[]>}
 */
export async function getStatuses({companyId}) {
  const {accessToken, tokenInfo} = await getCredentials({companyId});

  const lists = await fetchSalesforce({
    path: tokenInfo.urls.query,
    params: {
      q: 'SELECT Id, ApiName FROM TaskStatus',
    },
    accessToken,
  });

  return lists.records.map(list => ({
    id: list.Id,
    name: list.ApiName,
  }));
}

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

async function buildDescription({
  action,
  userId,
  requestId,
  dataPoints,
  lookupData,
}) {
  const noun = ACTION_NOUNS[action];

  // todo
  // const allDataPointGroups = await getDataPointGroups();
  const dataPointNames = dataPoints.map(({id}) =>
    // todo
    // allDataPointGroups.find(x => x.id === id),
    ({id, name: 'TODO: fetch name'}),
  );

  const ticketDescription = await renderTemplate(`salesforce-task-${noun}`, {
    userId,
    lookupData:
      lookupData && Object.keys(lookupData).length
        ? JSON.stringify(lookupData, null, 2)
        : '',
    uploadLink: `${DATA_UPLOAD_FRONT_END_URL}/${requestId}`,
    dataPointNames: dataPointNames
      .map(({name, id}) => `- **${name}** (\`${id}\`)`)
      .join('\n'),
    now: new Date().toUTCString(),
  });

  return formatSalesforceDescription(ticketDescription);
}

/**
 *
 * @param {{
 * action: import('@datawallet/constants/cosmos').Action
 * requestId: string
 * companyId: string
 * userId: string
 * dataPoints: any[]
 * lookupData?: {emails: string[], phones:[], addresses: any[]}
 * correlationId: string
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
    ActivityDate: addDays(Date.now(), DUE_DAYS),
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
      dataPointGroupIds: dataPoints,
      lookupData,
      last_status: statuses.find(
        x => x.name === actionSettings.settings.initialStatus,
      ).id,
    },
  });
}
