import {saveSettings as saveSettingsToDb} from '../../models/third-party-integrations';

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

export function getProperties() {
  return Promise.resolve([]);
}
