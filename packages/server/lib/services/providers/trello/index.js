import fetch from 'isomorphic-fetch';
import {Router} from 'express';
import {isDev} from '@datawallet/constants/environment';
import {BACK_END_URL} from '@datawallet/constants/urls';
import {ACTIONS} from '@datawallet/constants/cosmos';
import addDays from 'date-fns/add_days';
import debug from 'debug';

import redis from '../../redis';
import * as rawWebhooks from '../../webhooks';
import {getDataPointGroups} from '../../../routes/data-point-groups';

const log = debug('server:services:providers:trello');

const DUE_DAYS = 45;
const TRELLO_API_KEY = '08607a9594b698eb51daaa8022b877da';
const TRELLO_API_URL = 'https://api.trello.com/1';

// todo: actually get real oauth token rather than just nico's
const TRELLO_OAUTH_TOKEN =
  'e0b8486244a753d9c3e078ee5dbf9ebb22dea5879720dae01653daf71848c3ec';

// todo: get these ids dynamically from db?
const BOARDS = {
  LOOKUP: isDev
    ? {
        id: 'xHORk3aw', // https://trello.com/b/xHORk3aw/data-lookup-request
        initialListId: '5d63f6669cfcf07c98ace2e7', // Incoming Lookup Request,
        foundListId: '5d63f6669cfcf07c98ace2eb',
        notFoundListId: '5d63f6669cfcf07c98ace2ec',
      }
    : {
        id: 'SAcuNCF6', // https://trello.com/b/SAcuNCF6/data-lookup-request
        initialListId: '5d5c1728c5f9130a2c7d1c03', // Incoming Lookup Request,
        foundListId: '5d5c1745c7de8473b62dbf1a',
        notFoundListId: '5d5c17576de2bc3fb4f9c184',
      },
  DELETE: isDev
    ? {
        id: 'bFVzzMn8', // https://trello.com/b/bFVzzMn8/data-lookup-request
        initialListId: '5d63f695596bc4149f278d97', // Incoming Delete Request
        doneListId: '5d63f695596bc4149f278d9c',
      }
    : {
        id: 'EvGBEqvX', // https://trello.com/b/EvGBEqvX/data-lookup-request
        initialListId: '5d5bb89666ddec4e543973bb', // Incoming Delete Request
        doneListId: '5d5bb8d281b688760b0a507b',
      },
  DOWNLOAD: isDev
    ? {
        id: 'baxQ6tvz', // https://trello.com/b/baxQ6tvz/data-lookup-request
        initialListId: '5d63f6d35d7d201ae75c61a7', // Incoming Download Request
        doneListId: '5d63f6d35d7d201ae75c61ac',
      }
    : {
        id: 'ClIKWotU', // https://trello.com/b/ClIKWotU/data-lookup-request
        initialListId: '5d63f4d9c5c5836dc32574ac', // Incoming Download Request
        doneListId: '5d5bc06779463544225a2a22',
      },
};

// fetch(
//   buildTrelloURL(`/boards/ClIKWotU/lists`, {
//     key: TRELLO_API_KEY,
//     token: TRELLO_OAUTH_TOKEN,
//   }),
// )
//   .then(x => x.text())
//   .then(console.log);

function buildTrelloURL(path, params = {}) {
  let res = `${TRELLO_API_URL}${path}`;
  Object.keys(params).forEach((paramKey, i) => {
    const symbol = i === 0 ? '?' : '&';
    const paramValue = encodeURIComponent(params[paramKey]);
    res += `${symbol}${paramKey}=${paramValue}`;
  });

  return res;
}

const redisKey = cardId => `webhooks:trello:${cardId}`;

async function addWebhook({
  cardId,
  requestId,
  userId,
  callbackURL,
  credentialsParams,
}) {
  const {id: webhookId} = await fetch(
    buildTrelloURL(`/webhooks`, {
      ...credentialsParams,
      idModel: cardId,
      active: true,
      callbackURL,
      description: `Auto-generated for ticket ${cardId} corresponding to request ${requestId}`,
    }),
    {
      method: 'POST',
    },
  ).then(res => res.json());
  await redis.set(
    redisKey(cardId),
    JSON.stringify({
      credentialsParams,
      webhookId,
      requestId,
      userId,
    }),
  );
}

async function deleteWebhook({cardId}) {
  const {userId, webhookId, requestId, credentialsParams} = await redis
    .get(redisKey(cardId))
    .then(raw => JSON.parse(raw));

  await fetch(
    buildTrelloURL(`/webhooks/${webhookId}`, {
      ...credentialsParams,
    }),
    {
      method: 'DELETE',
    },
  );
  await redis.del(redisKey(cardId));
  return {userId, requestId};
}

/**
 *
 * @param {{
 * token?: string
 * action: 'lookup'|'delete'|'download'
 * requestId: string
 * userId: string
 * dataPoints: any[]
 * lookupData?: {emails: string[], phones:[], addresses: any[]}
 * }} param0
 */
export async function openTicket({
  action,
  token = TRELLO_OAUTH_TOKEN,
  requestId,
  userId,
  dataPoints,
  lookupData,
}) {
  const credentialsParams = {
    key: TRELLO_API_KEY,
    token,
  };
  const params = {
    ...credentialsParams,
    requestId,
  };
  let idList;
  let noun;

  switch (action) {
    case ACTIONS.DELETE: {
      idList = BOARDS.DELETE.initialListId;
      noun = 'deletion';
      break;
    }
    case ACTIONS.LOOKUP: {
      idList = BOARDS.LOOKUP.initialListId;
      noun = 'lookup';
      break;
    }
    case ACTIONS.DOWNLOAD: {
      idList = BOARDS.DOWNLOAD.initialListId;
      noun = 'download';
      break;
    }

    default: {
      throw new Error(`Unrecognized action "${action}"`);
    }
  }

  const allDataPointGroups = await getDataPointGroups();
  const dataPointNames = dataPoints.map(({id}) =>
    allDataPointGroups.find(x => x.id === id),
  );
  const ticketName = `Datawallet-ticket#${requestId}`;
  const ticketDescription = `
The user with id \`${userId}\` has requested a data ${noun} for the following endpoints:

${dataPointNames.map(({name, id}) => `- **${name}** (\`${id}\`)`).join('\n')}
${
  lookupData && Object.keys(lookupData).length
    ? `\n\`\`\`${JSON.stringify(lookupData, null, 2)}\`\`\`\n`
    : ''
}
_This ticket was auto-generated by Datawallet Permissioning Engine_
_${new Date().toUTCString()}_
`;

  try {
    const {id: cardId} = await fetch(
      buildTrelloURL(`/cards`, {
        ...params,
        idList,
        name: ticketName,
        desc: ticketDescription,
        due: addDays(Date.now(), DUE_DAYS),
      }),
      {
        method: 'POST',
      },
    ).then(res => res.json());

    // todo: idk another way than ngrok for local testing
    const URL = isDev ? 'https://1b42601f.eu.ngrok.io' : BACK_END_URL;
    await addWebhook({
      cardId,
      requestId,
      callbackURL: `${URL}/webhooks/trello/${noun}-complete`,
      credentialsParams,
      userId,
    });
  } catch (e) {
    log(e);
  }
}

export const webhooks = Router();

function isActionableRequest(body, listIds) {
  if (body && body.action) {
    const {listBefore, listAfter} = body.action.data;
    return (
      listAfter &&
      listBefore.id !== listAfter.id &&
      listIds.some(listId => listAfter.id === listId)
    );
  }
  return false;
}

webhooks.head(`/download-complete`, (req, res) => res.status(200).send());
webhooks.post(`/download-complete`, async (req, res) => {
  if (isActionableRequest(req.body, [BOARDS.DOWNLOAD.doneListId])) {
    const {userId, requestId} = await deleteWebhook({
      cardId: req.body.model.id,
    });

    rawWebhooks.handleDownload({
      body: {
        user: userId,
        requestId,
        link: `${BACK_END_URL}/downloads/${userId}-${requestId}.json`,
      },
    });
  }
  res.status(204).send();
});

webhooks.head(`/deletion-complete`, (req, res) => res.status(200).send());
webhooks.post(`/deletion-complete`, async (req, res) => {
  if (isActionableRequest(req.body, [BOARDS.DELETE.doneListId])) {
    const {userId, requestId} = await deleteWebhook({
      cardId: req.body.model.id,
    });

    rawWebhooks.handleDeletion({
      body: {
        user: userId,
        requestId,
      },
    });
  }
  res.status(204).send();
});

webhooks.head(`/lookup-complete`, (req, res) => res.status(200).send());
webhooks.post(`/lookup-complete`, async (req, res) => {
  if (
    isActionableRequest(req.body, [
      BOARDS.LOOKUP.foundListId,
      BOARDS.LOOKUP.notFoundListId,
    ])
  ) {
    const {userId, requestId} = await deleteWebhook({
      cardId: req.body.model.id,
    });

    const {id: listId} = req.body.action.data.listAfter;
    rawWebhooks.handleLookup({
      body: {
        user: userId,
        requestId,
        link:
          listId === BOARDS.LOOKUP.notFoundListId
            ? null
            : `${BACK_END_URL}/downloads/${userId}-${requestId}.json`,
      },
    });
  }
  res.status(204).send();
});
