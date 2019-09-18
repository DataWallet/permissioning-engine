import fetch from 'node-fetch';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {passport} from '../config';
import {
  findByUserIdAndServiceName as findCreds,
  updateToken,
} from '../models/third-party-credentials';
import {findUser} from '../models/user';
import {
  getAllByUserIdAndServiceName as getAllSettings,
  saveSettings as saveSettingsToDb,
} from '../models/third-party-integrations';

const SALESFORCE_ENTRY_URL =
  'https://login.salesforce.com/services/oauth2/userinfo';

const SALESFORCE_TOKEN_URL =
  'https://login.salesforce.com/services/oauth2/token';

function buildURL(path, params = {}) {
  let res = path;

  Object.keys(params).forEach((paramKey, i) => {
    const symbol = i === 0 ? '?' : '&';
    const paramValue = encodeURIComponent(params[paramKey]);
    res += `${symbol}${paramKey}=${paramValue}`;
  });

  return res;
}

function fetchSalesforce({path, accessToken, params = {}, fetchOptions = {}}) {
  const options = {...fetchOptions};

  if (accessToken) {
    options.headers = {
      ...options.headers,
      Authorization: `Bearer ${accessToken}`,
    };
  }

  return fetch(
    buildURL(path, {
      ...params,
    }),
    options,
  ).then(response => {
    if (response.ok) {
      return response.json();
    }
    return response.text().then(text => {
      throw text;
    });
  });
}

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

async function getCredentials({userId}) {
  const credentials = await findCreds(userId, 'salesforce');

  if (!credentials) {
    throw new Error(`Salesforce is not connected for user ${userId}`);
  }

  let tokenInfo;

  const {accessToken, refreshToken, tokenSecret, companyId} = credentials;

  try {
    tokenInfo = await fetchUserInfo(accessToken);
  } catch (e) {
    tokenInfo = await refreshAndFetchUserInfo(refreshToken, companyId);
  }

  return {accessToken, tokenSecret, tokenInfo};
}

export async function getBoards({userId}) {
  const {accessToken, tokenInfo} = await getCredentials({userId});

  const boards = await fetchSalesforce({
    path: `${tokenInfo.urls.sobjects}Task/listviews`,
    accessToken,
  });

  return boards.listviews.map(board => ({
    id: board.id,
    name: board.label,
  }));
}

export async function getLists({userId}) {
  const {accessToken, tokenInfo} = await getCredentials({userId});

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
  userId,
  requestType,
  selectedBoard,
  selectedInitialList,
  selectedFinalList,
  selectedSuccessList,
  selectedFailureList,
}) {
  if (!Object.values(ACTIONS).includes(requestType)) {
    throw new Error(`Invalid action ${requestType}`);
  }
  const user = await findUser({id: userId});
  return saveSettingsToDb({
    companyId: user.companyId,
    action: requestType,
    serviceName: 'salesforce',
    settings: {
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
    },
  });
}

export async function getSettings({userId}) {
  const settings = await getAllSettings(userId, 'salesforce');
  return settings;
}
