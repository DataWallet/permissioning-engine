import {passport} from '../../config';
import fetch from './fetch';
import {
  updateToken,
  findByCompanyIdAndServiceName,
} from '../../models/third-party-credentials';

async function checkTokenValidity(accessToken) {
  const me = await fetch({
    path: `/oauth/v1/access-tokens/${accessToken}`,
  });

  return me.status !== 'error';
}

async function requestNewToken(refreshToken, companyId) {
  const tokenInfo = await fetch({
    path: '/oauth/v1/token',
    fetchOptions: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: {
        grant_type: 'refresh_token',
        client_id: passport.hubspot.clientID,
        client_secret: passport.hubspot.clientSecret,
        refresh_token: refreshToken,
      },
    },
  });

  if (!tokenInfo.access_token) {
    throw new Error(tokenInfo.message || 'Error while requesting a new token');
  }

  return updateToken({
    accessToken: tokenInfo.access_token,
    refreshToken: tokenInfo.refresh_token,
    serviceName: 'hubspot',
    companyId,
  });
}

export default async function getCredentials({companyId = null}) {
  let credentials = await findByCompanyIdAndServiceName(companyId, 'hubspot');

  if (!credentials) {
    throw new Error(`Hubspot is not connected for company ${companyId}`);
  }

  const isValid = await checkTokenValidity(credentials.accessToken);

  if (!isValid) {
    await requestNewToken(credentials.refreshToken, companyId);
    credentials = await findByCompanyIdAndServiceName(companyId, 'hubspot');
  }

  return credentials;
}
