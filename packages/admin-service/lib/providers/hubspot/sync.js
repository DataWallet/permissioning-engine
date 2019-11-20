import {ACTIONS} from '@datawallet/constants/cosmos';
import fetch from './fetch';
import getCredentials from './credentials';
import {getAllByCompanyIdAndServiceName} from '../../models/third-party-integrations';

function findContact(email, accessToken) {
  return fetch({
    path: `/contacts/v1/contact/email/${email}/profile`,
    accessToken,
  });
}

function setContactProperty(contact, property, value, accessToken) {
  return fetch({
    path: `/contacts/v1/contact/vid/${contact.vid}/profile`,
    accessToken,
    fetchOptions: {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: {properties: [{property, value}]},
    },
  });
}

async function getSyncSettings(companyId) {
  const allSettings = await getAllByCompanyIdAndServiceName(
    companyId,
    'hubspot',
  );

  const actionSettings = allSettings.find(
    s => s.action === ACTIONS.PERMISSIONS,
  );

  return actionSettings && actionSettings.settings;
}

export default async function syncContact({
  companyId,
  email,
  useCaseId,
  optIn,
}) {
  if (!email) return;

  const credentials = await getCredentials({companyId});
  const {accessToken} = credentials;

  // find if contact exists in hubspot
  const contact = await findContact(email, accessToken);

  if (!contact) return;

  const settings = await getSyncSettings(companyId);

  if (!settings || !settings.synced) return;

  // find a setting matching the currently changed user choice
  const sync = Object.values(settings.synced).find(
    data => data[0] === useCaseId,
  );

  if (!sync) return;

  await setContactProperty(contact, sync[1], optIn, accessToken);
}
