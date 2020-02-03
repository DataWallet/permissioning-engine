import {ACTIONS} from '@datawallet/constants/cosmos';
import {saveSettings as saveSettingsToDb} from '../../models/third-party-integrations';
import fetch from './fetch';
import getCredentials from './credentials';
import manageProperties from './properties';
import syncContact from './sync';

export const PROVIDER_NAME = 'hubspot';
export const requiredSettings = {
  [ACTIONS.PERMISSIONS]: ['synced'],
};
const VALID_REQUESTS = [ACTIONS.PERMISSIONS];

export const getActionHandlers = () => ({
  [ACTIONS.PERMISSIONS]: syncContact,
});

export async function saveSettings({
  companyId,
  requestType,
  synced,
  customProps,
}) {
  if (!VALID_REQUESTS.includes(requestType)) {
    throw new Error(`Invalid action ${requestType}`);
  }

  // maybe no need to wait ?
  await manageProperties(companyId, synced, customProps);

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
    path: '/properties/v1/contacts/properties',
    accessToken: credentials.accessToken,
  });

  return response
    .filter(({hidden}) => !hidden)
    .map(({name, label}) => ({name, label}));
}
