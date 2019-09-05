import fetch from 'node-fetch';
import {ACTIONS} from '@datawallet/constants/cosmos';
import strategy from '../strategies/trello';
import {passport} from '../config';
import {findByUserIdAndServiceName as findCreds} from '../models/third-party-credentials';
import {
  getAllByUserIdAndServiceName as getAllSettings,
  saveSettings as saveSettingsToDb,
} from '../models/third-party-integrations';
import {findUser} from '../models/user';

async function getCredentials({userId}) {
  const credentials = await findCreds(userId, 'trello');
  if (!credentials) {
    throw new Error(`Trello is not connected for user ${userId}`);
  }

  const {accessToken, tokenSecret} = credentials;
  const trelloId = await new Promise((resolve, reject) => {
    strategy.userProfile(accessToken, tokenSecret, {}, (err, profile) => {
      if (err) {
        reject(err);
      } else {
        resolve(profile.id);
      }
    });
  });

  return {accessToken, tokenSecret, trelloId};
}

const TRELLO_API_URL = 'https://api.trello.com/1';
function buildURL(path, params = {}) {
  let res = `${TRELLO_API_URL}${path}`;
  Object.keys(params).forEach((paramKey, i) => {
    const symbol = i === 0 ? '?' : '&';
    const paramValue = encodeURIComponent(params[paramKey]);
    res += `${symbol}${paramKey}=${paramValue}`;
  });

  return res;
}

function fetchTrello({path, accessToken, params = {}, fetchOptions = {}}) {
  return fetch(
    buildURL(path, {
      key: passport.trello.clientID,
      token: accessToken,
      ...params,
    }),
    fetchOptions,
  ).then(response => {
    if (response.ok) {
      return response.json();
    }
    return response.text().then(text => {
      throw text;
    });
  });
}

export async function getBoards({userId}) {
  const {accessToken, trelloId} = await getCredentials({userId});
  const boards = await fetchTrello({
    path: `/members/${trelloId}/boards`,
    params: {
      fields: 'id,name,shortUrl',
    },
    accessToken,
  });

  return boards;
}

export async function getLists({userId, boardId}) {
  const {accessToken} = await getCredentials({userId});
  const lists = await fetchTrello({
    path: `/boards/${boardId}/lists`,
    params: {
      // fields: 'lists',
    },
    accessToken,
  });

  return lists;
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
    serviceName: 'trello',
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
  const settings = await getAllSettings(userId, 'trello');
  return settings;
}
