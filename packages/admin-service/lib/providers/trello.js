import debugConfig from 'debug';
import fetch from 'node-fetch';
import {ACTIONS, ACTION_NOUNS} from '@datawallet/constants/cosmos';
import {
  DATA_UPLOAD_FRONT_END_URL,
  WEBHOOK_URL,
} from '@datawallet/constants/urls';
import addDays from 'date-fns/addDays';
import strategy from '../strategies/trello';
import {passport} from '../config';
import {
  findByUserIdAndServiceName,
  findByCompanyIdAndServiceName,
} from '../models/third-party-credentials';
import {
  saveSettings as saveSettingsToDb,
  getAllByCompanyIdAndServiceName as getSettings,
} from '../models/third-party-integrations';
import {findUser} from '../models/user';
import {
  create as createPendingRequest,
  getByRequestId,
} from '../models/pending-requests';
import {
  createOrUpdateWebhook,
  findAllByCompanyIdAndServiceName,
} from '../models/webhooks';
import renderTemplate from './templates/render';

export const PROVIDER_NAME = 'trello';
export const TICKET_PREFIX = 'Datawallet-ticket#';
const DUE_DAYS = 45;
const log = debugConfig(`admin-service:${PROVIDER_NAME}`);

export async function getCredentials({userId = null, companyId = null}) {
  const credentials = companyId
    ? await findByCompanyIdAndServiceName(companyId, PROVIDER_NAME)
    : await findByUserIdAndServiceName(userId, PROVIDER_NAME);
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

export function fetchTrello({
  path,
  accessToken,
  params = {},
  fetchOptions = {},
}) {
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

async function setupWebhook({
  boardId,
  companyId,
  action,
  callbackURL,
  accessToken,
}) {
  const existingWebhook = (await findAllByCompanyIdAndServiceName(
    companyId,
    PROVIDER_NAME,
  )).find(x => x.action === action);
  let webhookId;
  const params = {
    idModel: boardId,
    active: true,
    callbackURL: `${callbackURL}/${companyId}`,
    description: `Auto-generated for ticket ${boardId} corresponding to company ${companyId} and action ${action}`,
  };

  try {
    if (!existingWebhook) {
      ({id: webhookId} = await fetchTrello({
        path: '/webhooks',
        fetchOptions: {
          method: 'POST',
        },
        params,
        accessToken,
      }));
      await createOrUpdateWebhook(companyId, PROVIDER_NAME, action, webhookId);
      return;
    }
    await fetchTrello({
      path: `/webhooks/${existingWebhook.thirdPartyId}`,
      fetchOptions: {
        method: 'PUT',
      },
      params,
      accessToken,
    });
  } catch (e) {
    if (e !== 'A webhook with that callback, model, and token already exists') {
      throw e;
    }
  }
}

export const LABELS = {
  ERROR_MISSING: 'datawallet:error-missing',
  FILE_MISSING: 'datawallet:file-missing',
};
export async function labelCard({cardId, companyId}, label) {
  const {accessToken} = await getCredentials({companyId});

  await fetchTrello({
    path: `/cards/${cardId}/labels`,
    accessToken,
    fetchOptions: {
      method: 'POST',
    },
    params: {
      color: 'red',
      name: label,
    },
  }).catch(e => {
    if (e === 'that label is already on the card') {
      return;
    }
    throw e;
  });
}

export async function moveCard({cardId, to, companyId}) {
  const {accessToken} = await getCredentials({companyId});

  await fetchTrello({
    path: `/cards/${cardId}`,
    accessToken,
    fetchOptions: {
      method: 'PUT',
    },
    params: {
      idList: to,
    },
  });
}

export async function saveSettings({
  userId,
  requestType,
  selectedBoard,
  selectedInitialList,
  selectedFinalList,
  selectedSuccessList,
  selectedFailureList,
  selectedErrorList,
}) {
  if (!Object.values(ACTIONS).includes(requestType)) {
    throw new Error(`Invalid action ${requestType}`);
  }
  const {accessToken} = await getCredentials({userId});
  const user = await findUser({id: userId});
  const noun = ACTION_NOUNS[requestType];

  await setupWebhook({
    boardId: selectedBoard,
    callbackURL: `${WEBHOOK_URL}/webhooks/trello/${noun}-complete`,
    accessToken,
    action: requestType,
    companyId: user.companyId,
  });

  return saveSettingsToDb({
    companyId: user.companyId,
    action: requestType,
    serviceName: PROVIDER_NAME,
    settings: {
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
      selectedErrorList,
    },
  });
}

function createCard({accessToken, idList, name, desc, due}) {
  return fetchTrello({
    path: '/cards',
    accessToken,
    fetchOptions: {
      method: 'POST',
    },
    params: {
      idList,
      name,
      desc,
      due,
    },
  });
}

/**
 *
 * @param {{
 * action: import('@datawallet/constants/cosmos').Action
 * requestId: string
 * companyId: string
 * userId: string
 * dataPoints: any[]
 * lookupData?: {emails: string[], phones:[], addresses: any[]}
 * correlationId: string
 * }} param0
 */
export async function openTicket({
  action,
  requestId,
  companyId,
  userId,
  dataPoints,
  lookupData,
  correlationId,
}) {
  if (!Object.values(ACTIONS).includes(action)) {
    throw new Error(`Invalid action ${action}`);
  }

  const [credentials, allSettings] = await Promise.all([
    getCredentials({companyId}),
    getSettings(companyId, PROVIDER_NAME),
  ]);

  const actionSettings = allSettings.find(x => x.action === action);
  if (!actionSettings) {
    // todo what do we do?
    throw new Error('TODO: no settings found');
  }

  // todo
  // const allDataPointGroups = await getDataPointGroups();
  const dataPointNames = dataPoints.map(({id}) =>
    // todo
    // allDataPointGroups.find(x => x.id === id),
    ({id, name: 'TODO: fetch name'}),
  );

  const noun = ACTION_NOUNS[action];
  const ticketName = `${TICKET_PREFIX}${requestId}`;
  const ticketDescription = await renderTemplate(`trello-card-${noun}`, {
    userId,
    lookupData:
      lookupData && Object.keys(lookupData).length
        ? JSON.stringify(lookupData, null, 2)
        : '',
    uploadLink: `${DATA_UPLOAD_FRONT_END_URL}/${requestId}`,
    dataPointNames: dataPointNames
      .map(({name, id}) => `- **${name}** (\`${id}\`)`)
      .join('\n'),
    now: new Date().toUTCString(),
  });

  const request = await getByRequestId(requestId);
  if (request) {
    log('request already exists, ignoring');
    return;
  }

  const {id: externalId} = await createCard({
    ...credentials,
    idList: actionSettings.settings.selectedInitialList,
    name: ticketName,
    desc: ticketDescription,
    due: addDays(Date.now(), DUE_DAYS),
  });

  await createPendingRequest({
    correlationId,
    externalId,
    serviceName: PROVIDER_NAME,
    requestId,
    companyId,
    userId,
    metadata: {
      dataPointGroupIds: dataPoints,
      lookupData,
    },
  });
}
