import {ACTION_NOUNS} from '@datawallet/constants/cosmos';
import {DATA_UPLOAD_FRONT_END_URL} from '@datawallet/constants/urls';
import getCredentials from './credentials';
import fetchSalesforce from './fetch';
import renderTemplate from '../templates/render';

export const TASK_SUFFIX = '[Datawallet]';
export const SERVICE_NAME = 'salesforce';

export function formatSalesforceDescription(string) {
  // add an invisible character to prevent trimmage from stoopid salesforce.
  return string.replace(/\n$/gm, `\n${String.fromCharCode(10240)}`);
}

export async function buildDescription({
  action,
  userId,
  requestId,
  dataPoints,
  lookupData,
}) {
  const noun = ACTION_NOUNS[action];

  const ticketDescription = await renderTemplate(`salesforce-task-${noun}`, {
    userId,
    lookupData:
      lookupData && Object.keys(lookupData).length
        ? JSON.stringify(lookupData, null, 2)
        : '',
    uploadLink: `${DATA_UPLOAD_FRONT_END_URL}/${requestId}`,
    dataPoints: dataPoints
      .map(
        ({name, externalId, id}) =>
          `
- **${name}**
  - Data Object ID in your systems: \`${externalId}\`
  - Datawallet Data Object ID: \`${id}\``,
      )
      .join(''),
    now: new Date().toUTCString(),
  });

  return formatSalesforceDescription(ticketDescription);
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
