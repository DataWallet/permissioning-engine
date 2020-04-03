import {ACTIONS} from '@datawallet/constants/cosmos';
import fetch from './fetch';
import getCredentials from './credentials';
import {getAllByCompanyIdAndServiceName} from '../../models/third-party-integrations';

async function findContact(email, accessToken) {
  const contact = await fetch({
    path: `/contacts/v1/contact/email/${email}/profile`,
    accessToken,
  });
  if (!contact.vid) {
    return null;
  }
  return contact;
}

function createContact(email, accessToken) {
  return fetch({
    path: '/contacts/v1/contact',
    accessToken,
    fetchOptions: {
      method: 'POST',
      body: {
        properties: [{property: 'email', value: email}],
      },
      headers: {
        'Content-Type': 'application/json',
      },
    },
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
  choosableId: useCaseId,
  optIn,
}) {
  if (!email) return;

  const credentials = await getCredentials({companyId});
  const {accessToken} = credentials;

  // find if contact exists in hubspot
  let contact = await findContact(email, accessToken);
  if (!contact) {
    contact = await createContact(email, accessToken);
  }

  const settings = await getSyncSettings(companyId);

  if (!settings || !settings.synced) return;

  // find a setting matching the currently changed user choice
  const sync = Object.values(settings.synced).find(
    data => data[0] === useCaseId,
  );

  if (!sync) return;

  await setContactProperty(contact, sync[1], optIn, accessToken);
}
