import {passport} from '../../config';
import fetchSalesforce from './fetch';
import {
  updateToken,
  findByCompanyIdAndServiceName,
  findByUserIdAndServiceName,
} from '../../models/third-party-credentials';

export const PROVIDER_NAME = 'salesforce';
const SALESFORCE_ENTRY_URL =
  'https://login.salesforce.com/services/oauth2/userinfo';

const SALESFORCE_TOKEN_URL =
  'https://login.salesforce.com/services/oauth2/token';

function fetchUserInfo(accessToken) {
  return fetchSalesforce({
    path: SALESFORCE_ENTRY_URL,
    params: {
      version: 'latest',
      format: 'json',
      access_token: accessToken,
    },
  });
}

async function refreshAndFetchUserInfo(refreshToken, companyId) {
  // refresh token if expired
  const refreshed = await fetchSalesforce({
    path: SALESFORCE_TOKEN_URL,
    params: {
      grant_type: 'refresh_token',
      client_id: passport.salesforce.clientID,
      client_secret: passport.salesforce.clientSecret,
      refresh_token: refreshToken,
    },
    fetchOptions: {
      method: 'POST',
    },
  });

  await updateToken({
    accessToken: refreshed.access_token,
    serviceName: 'salesforce',
    companyId,
  });

  return fetchUserInfo(refreshed.access_token);
}

export default async function getCredentials({
  userId = null,
  companyId = null,
}) {
  const credentials = companyId
    ? await findByCompanyIdAndServiceName(companyId, PROVIDER_NAME)
    : await findByUserIdAndServiceName(userId, PROVIDER_NAME);

  if (!credentials) {
    throw new Error(`Salesforce is not connected for user ${userId}`);
  }

  let tokenInfo;

  const {accessToken, refreshToken, tokenSecret} = credentials;

  try {
    tokenInfo = await fetchUserInfo(accessToken);
    if (tokenInfo === 'Bad_OAuth_Token') {
      throw new Error(tokenInfo);
    }
  } catch (e) {
    tokenInfo = await refreshAndFetchUserInfo(refreshToken, companyId);
  }

  return {accessToken, tokenSecret, tokenInfo};
}
