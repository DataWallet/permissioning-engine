/* eslint-disable no-unused-vars */

// TODO: refactor this file post https://github.com/DataWallet/permissioning-engine/pull/66/files
// TODO: remove the eslint disable

import fetch from 'node-fetch';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {findUser} from '../models/user';
import strategy from '../strategies/trello';
import {passport} from '../config';

async function getCredentials({userId}) {
  const user = await findUser({_id: userId});
  if (!user.trello) {
    throw new Error(`Trello is not connected for user ${userId}`);
  }

  const {token, tokenSecret} = user.trello;
  const trelloId = await new Promise((resolve, reject) => {
    strategy.userProfile(token, tokenSecret, {}, (err, profile) => {
      if (err) {
        reject(err);
      } else {
        resolve(profile.id);
      }
    });
  });

  return {token, tokenSecret, trelloId};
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

function fetchTrello({path, token, params = {}, fetchOptions = {}}) {
  return fetch(
    buildURL(path, {
      key: passport.trello.clientID,
      token,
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
  const {token, trelloId} = await getCredentials({userId});
  const boards = await fetchTrello({
    path: `/members/${trelloId}/boards`,
    params: {
      fields: 'id,name,shortUrl',
    },
    token,
  });

  return boards;
}

export async function getLists({userId, boardId}) {
  const {token} = await getCredentials({userId});
  const lists = await fetchTrello({
    path: `/boards/${boardId}/lists`,
    params: {
      // fields: 'lists',
    },
    token,
  });

  return lists;
}

const fakeDB = {
  [ACTIONS.DOWNLOAD]: {},
  [ACTIONS.DELETE]: {},
  [ACTIONS.LOOKUP]: {},
};

export async function saveSettings({
  userId,
  requestType,
  selectedBoard,
  selectedInitialList,
  selectedFinalList,
  selectedSuccessList,
  selectedFailureList,
}) {
  const user = await findUser({_id: userId});

  fakeDB[requestType] = {
    selectedBoard,
    selectedInitialList,
    selectedFinalList,
    selectedSuccessList,
    selectedFailureList,
  };
}

export async function getSettings({userId}) {
  return fakeDB;
}
