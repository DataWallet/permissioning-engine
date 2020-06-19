import debugConfig from 'debug';
import fetch from 'node-fetch';
import {ACTIONS, ACTION_NOUNS, STATUSES} from '@datawallet/constants/cosmos';
import {
  DATA_UPLOAD_FRONT_END_URL,
  WEBHOOK_URL,
  DASHBOARD_FRONT_END_URL,
} from '@datawallet/constants/urls';
import {TRELLO_BOARD_LIST} from '@datawallet/constants/trello';
import strategy from '../strategies/trello';
import {passport} from '../config';
import {EMAIL_TYPES} from '../models/user-emails-sent';
import {
  findByUserIdAndServiceName,
  findByCompanyIdAndServiceName,
  invalidateCredentials,
} from '../models/third-party-credentials';
import {
  saveSettings as saveSettingsToDb,
  getAllByCompanyIdAndServiceName as getSettings,
  removeSettings,
} from '../models/third-party-integrations';
import {findUser} from '../models/user';
import {
  create as createPendingRequest,
  getByRequestId,
} from '../models/pending-requests';
import {
  createOrUpdateWebhook,
  findAllByCompanyIdAndServiceName,
  removeWebhook,
} from '../models/webhooks';
import renderTemplate from './templates/render';
import {updateRequest} from '../models/user-activity';
import sendEmail from '../services/email';

export const PROVIDER_NAME = 'trello';
export const TICKET_PREFIX = 'Datawallet-ticket#';
export const requiredSettings = {
  // selectedBoard,
  // selectedInitialList,
  // selectedFinalList,
  // selectedSuccessList,
  // selectedFailureList,
  // selectedErrorList,
  [ACTIONS.DOWNLOAD]: [
    'selectedBoard',
    'selectedInitialList',
    'selectedFinalList',
    'selectedErrorList',
  ],
  [ACTIONS.DELETE]: [
    'selectedBoard',
    'selectedInitialList',
    'selectedFinalList',
    'selectedErrorList',
  ],
  [ACTIONS.LOOKUP]: [
    'selectedBoard',
    'selectedInitialList',
    'selectedSuccessList',
    'selectedFailureList',
    'selectedErrorList',
  ],
  [ACTIONS.DO_NOT_SELL]: [
    'selectedBoard',
    'selectedInitialList',
    'selectedFinalList',
    'selectedErrorList',
  ],
  [ACTIONS.RECTIFY]: [
    'selectedBoard',
    'selectedInitialList',
    'selectedFinalList',
    'selectedErrorList',
  ],
};
const log = debugConfig(`admin-service:${PROVIDER_NAME}`);

export async function getCredentials({userId = null, companyId = null}) {
  const credentials = companyId
    ? await findByCompanyIdAndServiceName(companyId, PROVIDER_NAME)
    : await findByUserIdAndServiceName(userId, PROVIDER_NAME);
  if (!credentials) {
    throw new Error(`Trello is not connected for user ${userId}`);
  }

  const {accessToken, tokenSecret} = credentials;
  try {
    const trelloId = await new Promise((resolve, reject) => {
      strategy.userProfile(accessToken, tokenSecret, {}, (err, profile) => {
        if (err) {
          const {statusCode, data} = err;
          reject(
            new Error(
              `statusCode: ${statusCode}; data: ${JSON.stringify(data)}`,
            ),
          );
        } else {
          resolve(profile.id);
        }
      });
    });

    return {accessToken, tokenSecret, trelloId};
  } catch (err) {
    log(err);
    await invalidateCredentials({
      companyId: credentials.companyId,
      serviceName: PROVIDER_NAME,
    });

    const user = await findUser({id: userId});
    await sendEmail({
      userId: (await findUser({email: 'nico@datawallet.com'})).id,
      type: EMAIL_TYPES.INTEGRATION_ERROR,
      subject: `Something went wrong with ${PROVIDER_NAME}`,
      data: {
        name: user.name,
        integrationName: PROVIDER_NAME,
        integrationUrl: `${DASHBOARD_FRONT_END_URL}/integrations`,
      },
    });

    throw err;
  }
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

export const ERROR_LABEL = 'Rejection Reason';
export const LABELS = {
  ERROR_MISSING: 'datawallet:rejection-reason-missing',
  FILE_MISSING: 'datawallet:file-missing',
  LOGGED: 'datawallet:logged',
};
const LABEL_COLORS = {
  [LABELS.ERROR_MISSING]: 'red',
  [LABELS.FILE_MISSING]: 'red',
  [LABELS.LOGGED]: 'green',
};
const PLUGIN_ALREADY_ENABLED = 'PLUGIN_ALREADY_ENABLED';
const CUSTOM_FIELD_DUPLICATE_FIELD = 'CUSTOM_FIELD_DUPLICATE_FIELD';
// we want to enable the custom fields power up && add an error
// field if it doesn't already exist.
async function enableCustomFieldsPowerUp({boardId, accessToken}) {
  const powerUpId = '56d5e249a98895a9797bebb9';
  try {
    const allPlugins = await fetchTrello({
      path: `/boards/${boardId}/plugins`,
      accessToken,
    });
    if (
      allPlugins &&
      allPlugins.length &&
      !allPlugins.map(x => x.id).includes(powerUpId)
    ) {
      await fetchTrello({
        path: `/boards/${boardId}/boardPlugins`,
        fetchOptions: {
          method: 'POST',
        },
        params: {
          idPlugin: powerUpId,
        },
        accessToken,
      });
    }
  } catch (e) {
    const {error} = JSON.parse(e);
    if (error !== PLUGIN_ALREADY_ENABLED) {
      throw e;
    }
  }

  try {
    await fetchTrello({
      path: `/customFields`,
      fetchOptions: {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          idModel: boardId,
          modelType: 'board',
          name: ERROR_LABEL,
          type: 'text',
          pos: 'bottom',
          display_cardFront: true,
        }),
      },
      accessToken,
    });
  } catch (e) {
    const {error} = JSON.parse(e);
    if (error !== CUSTOM_FIELD_DUPLICATE_FIELD) {
      throw e;
    }
  }
}

export async function removeIntegration({companyId, action}) {
  const webhooks = await findAllByCompanyIdAndServiceName(
    companyId,
    PROVIDER_NAME,
  );
  const webhook = webhooks.find(w => w.action === action);
  if (!webhook) {
    return;
  }

  const {accessToken} = await getCredentials({companyId});
  await fetchTrello({
    path: `/webhooks/${webhook.thirdPartyId}`,
    fetchOptions: {
      method: 'DELETE',
    },
    accessToken,
  });
  await Promise.all([
    removeWebhook(companyId, PROVIDER_NAME, action, false),
    removeSettings({
      companyId,
      serviceName: PROVIDER_NAME,
      action,
    }),
  ]);
}

async function setupWebhook({
  boardId,
  companyId,
  action,
  callbackURL,
  accessToken,
}) {
  const existingWebhook = (
    await findAllByCompanyIdAndServiceName(companyId, PROVIDER_NAME)
  ).find(x => x.action === action);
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
    } else {
      await fetchTrello({
        path: `/webhooks/${existingWebhook.thirdPartyId}`,
        fetchOptions: {
          method: 'PUT',
        },
        params,
        accessToken,
      });
    }

    await enableCustomFieldsPowerUp({
      boardId,
      accessToken,
    });
  } catch (e) {
    console.log(e); // eslint-disable-line no-console
    if (e !== 'A webhook with that callback, model, and token already exists') {
      throw e;
    }
  }
}
export async function createBoardFromTemplate({userId, companyId}) {
  try {
    const {accessToken} = await getCredentials({userId});
    await Promise.all(
      TRELLO_BOARD_LIST.map(async ({id, name}) =>
        fetchTrello({
          path: `/boards`,
          fetchOptions: {
            method: 'POST',
          },
          params: {
            name,
            idBoardSource: id,
            keepFromSource: 'all',
          },
          accessToken,
        }),
      ),
    );
    const boards = await getBoards({userId});
    const boardsWithLists = await Promise.all(
      boards.map(async ({id, name}) => ({
        id,
        name,
        requestType: TRELLO_BOARD_LIST.find(b => b.name === name).requestType,
        list: await getLists({userId, boardId: id}),
      })),
    );

    await Promise.all(
      boardsWithLists.map(async ({id, requestType, list}) => {
        const noun = ACTION_NOUNS[requestType];
        await setupWebhook({
          boardId: id,
          callbackURL: `${WEBHOOK_URL}/webhooks/trello/${noun}-complete`,
          accessToken,
          action: requestType,
          companyId,
        });

        await saveSettingsToDb({
          userId,
          companyId,
          serviceName: PROVIDER_NAME,
          action: requestType,
          settings: {
            selectedBoard: id,
            selectedInitialList: list[0] && list[0].id,
            selectedFinalList: list[2] && list[2].id,
            selectedSuccessList: list[3] && list[3].id,
            selectedFailureList: list[4] && list[4].id,
            selectedErrorList:
              list[list.length - 1] && list[list.length - 1].id,
          },
        });
      }),
    );
    return boards;
  } catch (err) {
    log(err);
    throw new Error("Couldn't create boards from templates");
  }
}
export async function labelCard({cardId, companyId}, label) {
  const {accessToken} = await getCredentials({companyId});

  await fetchTrello({
    path: `/cards/${cardId}/labels`,
    accessToken,
    fetchOptions: {
      method: 'POST',
    },
    params: {
      color: LABEL_COLORS[label],
      name: label,
    },
  }).catch(e => {
    if (e === 'that label is already on the card') {
      return;
    }
    throw e;
  });
}

export async function removeLabelFromCard({cardId, companyId}, label) {
  const {accessToken} = await getCredentials({companyId});

  const currentLabels = await fetchTrello({
    path: `/cards/${cardId}/labels`,
    accessToken,
  });

  const labelToRemove = currentLabels.find(({name}) => name === label);
  if (labelToRemove) {
    await fetchTrello({
      path: `/cards/${cardId}/idLabels/${labelToRemove.id}`,
      accessToken,
      fetchOptions: {
        method: 'DELETE',
      },
    });
  }
}

export async function removeLabelsFromCard({cardId, companyId}, labels = []) {
  await Promise.all(
    labels.map(label => removeLabelFromCard({cardId, companyId}, label)),
  );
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

function formatDataPoints(dataPoints) {
  return dataPoints
    .map(
      ({name, externalId, id}) =>
        `
- **${name}**
- Data Object ID in _your_ systems: \`${externalId || 'N/A'}\`
- Datawallet Data Object ID: \`${id}\``,
    )
    .join('');
}

/**
 *
 * @param {{
 * action: import('@datawallet/constants/cosmos').Action
 * requestId: string
 * companyId: string
 * userId: string
 * dataPoints: import('../models/data-point-groups').DataPointGroups[]
 * lookupData?: {
 *    emails: string[],
 *    phones:[],
 *    addresses: any[],
 *    identity: {
 *      firstName: string,
 *      lastName: string,
 *      middleNames: string
 *    }
 * }
 * email?: string
 * correlationId: string
 * dueDate: Date
 * }} param0
 */
export async function openTicket({
  action,
  requestId,
  companyId,
  userId,
  dataPoints,
  email,
  lookupData,
  correlationId,
  dueDate,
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

  const noun = ACTION_NOUNS[action];
  const ticketName = `${TICKET_PREFIX}${requestId}`;
  const lookupDataString =
    lookupData && Object.keys(lookupData).length
      ? JSON.stringify(lookupData, null, 2)
      : '';

  let ticketPayload;
  let anonymous = '';
  if (action === ACTIONS.DO_NOT_SELL) {
    ticketPayload = {
      email,
      lookupDataString,
      dataPoints: formatDataPoints(dataPoints),
    };
    anonymous = 'anonymous-';
  } else if (action === ACTIONS.LOOKUP) {
    ticketPayload = {
      lookupDataString,
    };
    anonymous = 'anonymous-';
  } else {
    // delete or download
    ticketPayload = {
      dataPoints: formatDataPoints(dataPoints),
      userId,
    };
    if (lookupDataString) {
      ticketPayload.lookupDataString = lookupDataString;
      anonymous = 'anonymous-';
    }
  }

  const ticketDescription = await renderTemplate(
    `trello-card-${anonymous}${noun}`,
    {
      ...ticketPayload,
      uploadLink: `${DATA_UPLOAD_FRONT_END_URL}/${requestId}`,
      now: new Date().toUTCString(),
    },
  );

  const request = await getByRequestId(requestId);
  if (request) {
    log('request already exists, ignoring');
    return;
  }

  const {id: externalId, url} = await createCard({
    ...credentials,
    idList: actionSettings.settings.selectedInitialList,
    name: ticketName,
    desc: ticketDescription,
    due: dueDate,
  });

  await createPendingRequest({
    correlationId,
    externalId,
    serviceName: PROVIDER_NAME,
    requestId,
    companyId,
    userId,
    metadata: {
      action,
      dataPointGroupIds: dataPoints.map(x => x.id),
      lookupData,
    },
  });

  await updateRequest({
    correlationId,
    externalId,
    status: STATUSES.PENDING,
    metadata: {
      serviceName: PROVIDER_NAME,
      ticketUrl: url,
    },
  });
}

export const getActionHandlers = () => ({
  [ACTIONS.DOWNLOAD]: openTicket,
  [ACTIONS.DELETE]: openTicket,
  [ACTIONS.LOOKUP]: openTicket,
  [ACTIONS.DO_NOT_SELL]: openTicket,
  [ACTIONS.RECTIFY]: openTicket,
});
