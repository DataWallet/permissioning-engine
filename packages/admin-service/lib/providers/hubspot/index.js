import {saveSettings as saveSettingsToDb} from '../../models/third-party-integrations';
import fetch from '../../utils/fetch-integration';
import getCredentials from './credentials';

export const PROVIDER_NAME = 'hubspot';
const VALID_REQUESTS = ['permissions'];

export async function saveSettings({companyId, requestType, synced}) {
  if (!VALID_REQUESTS.includes(requestType)) {
    throw new Error(`Invalid action ${requestType}`);
  }

  return saveSettingsToDb({
    companyId,
    action: requestType,
    serviceName: PROVIDER_NAME,
    settings: {
      synced,
    },
  });
}

export async function getProperties(user) {
  const credentials = await getCredentials(user);

  const response = await fetch({
    path: 'https://api.hubapi.com/properties/v1/contacts/properties',
    accessToken: credentials.accessToken,
  });

  return response
    .filter(({hidden}) => !hidden)
    .map(({name, label}) => ({name, label}));
}
