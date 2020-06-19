import {Router} from 'express';
import debug from 'debug';
import {createHmac, timingSafeEqual} from 'crypto';
import {parseJSON as parseDate, isSameDay} from 'date-fns';

import {isLive, isDev} from '@datawallet/constants/environment';
import {
  ADMIN_SERVICE_URL,
  DATA_UPLOAD_BUCKET,
  DATA_UPLOAD_HOLDING_BUCKET,
} from '@datawallet/constants/urls';
import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import {send} from '@datawallet/bus-stop';
import getS3FileDownloadURL from '@datawallet/common/node/aws/get-s3-file-download-url';
import getS3FileInfo from '@datawallet/common/node/aws/get-s3-file-info';
import moveFile from '@datawallet/common/node/aws/move-s3-file';
import {UpdateRequestStatus} from '@datawallet/bus-stop/lib/messages/request';

import {aws, passport} from '../../config';
import {getAllByCompanyIdAndServiceName as getSettings} from '../../models/third-party-integrations';
import {
  fulfill as fulfillPendingRequest,
  get as getPendingRequest,
} from '../../models/pending-requests';
import {
  PROVIDER_NAME,
  TICKET_PREFIX,
  labelCard,
  removeLabelsFromCard,
  moveCard,
  fetchTrello,
  getCredentials,
  LABELS,
  ERROR_LABEL,
} from '../../providers/trello';
import {updateRequest} from '../../models/user-activity';

const log = debug('admin-service:webhooks:trello');

const awsCredentials = isLive
  ? {}
  : {
      accessKeyId: aws.accessKeyId,
      secretAccessKey: aws.secretAccessKey,
    };

function isActionableRequest(body, listIds) {
  if (body && body.action) {
    const {listBefore, listAfter, card} = body.action.data;
    if (!card || !card.name || !card.name.startsWith(TICKET_PREFIX)) {
      return false;
    }

    return Boolean(
      listAfter &&
        listBefore.id !== listAfter.id &&
        listIds.some(listId => listAfter.id === listId),
    );
  }
  return false;
}

const webhooks = Router();

function verifyRequestAuthenticity(req, res, next) {
  if (isDev || req.method === 'HEAD') {
    next();
    return;
  }
  const content = `${JSON.stringify(req.body)}${ADMIN_SERVICE_URL}${
    req.originalUrl
  }`;
  const digest = createHmac('sha1', passport.trello.clientSecret)
    .update(content)
    .digest('base64');
  const headerHash = req.headers['x-trello-webhook'];
  try {
    const eq = timingSafeEqual(Buffer.from(digest), Buffer.from(headerHash));
    if (!eq) {
      throw new Error();
    }
    next();
  } catch (e) {
    res.status(400);
  }
}

/**
 *
 * @param {{
 * companyId: string
 * boardId: string
 * externalId: string
 * previousListId: string
 * correlationId: string
 * userId: string
 * requestId: string
 * }} param0
 */
async function handleError({
  companyId,
  boardId,
  externalId,
  previousListId,
  correlationId,
  userId,
  requestId,
}) {
  const {accessToken} = await getCredentials({companyId});

  // https://developers.trello.com/docs/getting-started-custom-fields#section-custom-field-values-on-cards
  const [boardItems, {customFieldItems: cardItems}] = await Promise.all([
    fetchTrello({
      path: `/boards/${boardId}/customFields`,
      accessToken,
    }),
    fetchTrello({
      path: `/cards/${externalId}`,
      accessToken,
      params: {
        fields: 'name',
        customFieldItems: true,
      },
    }),
  ]);

  const errorField = boardItems.find(({name}) => name === ERROR_LABEL);
  if (!errorField) {
    // no integration enabled...
    return null;
  }

  const {id} = errorField;
  const {
    value: {text: error},
  } = cardItems.find(i => i.idCustomField === id) || {value: {text: null}};
  if (!error) {
    await labelCard({cardId: externalId, companyId}, LABELS.ERROR_MISSING);
    await moveCard({cardId: externalId, to: previousListId, companyId});
    return null;
  }

  await removeLabelsFromCard({cardId: externalId, companyId}, [
    LABELS.ERROR_MISSING,
    LABELS.FILE_MISSING,
  ]);
  await send(
    UpdateRequestStatus.serialize({
      correlationId,
      userId,
      requestId,
      companyId,
      error,
      status: STATUSES.ERROR,
    }),
  );
  await fulfillPendingRequest(externalId);
  await updateRequest({
    correlationId,
    error,
    status: STATUSES.ERROR,
    externalId,
  });
  await removeLabelsFromCard({cardId: externalId, companyId}, [
    LABELS.ERROR_MISSING,
    LABELS.FILE_MISSING,
  ]);
  await labelCard({cardId: externalId, companyId}, LABELS.LOGGED);

  return error;
}

/**
 * @typedef {'selectedFinalList'|'selectedErrorList'|'selectedSuccessList'|'selectedFailureList'} ListName
 * @typedef {import('../../models/webhooks').Action} Action
 * @type {{[x in Action]: ListName[]}} ACTION_SETTINGS_MAP
 */
const ACTION_SETTINGS_MAP = {
  [ACTIONS.DOWNLOAD]: ['selectedFinalList', 'selectedErrorList'],
  [ACTIONS.DELETE]: ['selectedFinalList', 'selectedErrorList'],
  [ACTIONS.LOOKUP]: [
    'selectedSuccessList',
    'selectedFailureList',
    'selectedErrorList',
  ],
  [ACTIONS.DO_NOT_SELL]: ['selectedFinalList', 'selectedErrorList'],
  [ACTIONS.RECTIFY]: ['selectedFinalList', 'selectedErrorList'],
};
/**
 * @param {{
 * companyId: string
 * action: Action
 * body: any
 * }} param0
 */
async function getInformation({companyId, action, body}) {
  const companySettings = await getSettings(companyId, PROVIDER_NAME);
  const actionRow = companySettings.find(x => x.action === action);

  if (!actionRow || !actionRow.settings) {
    return null;
  }

  const {settings} = actionRow;
  const actionableListIds = ACTION_SETTINGS_MAP[action].map(
    key => settings[key],
  );

  const {data} = body.action;
  const {card} = data || {};
  const {id: externalId} = card || {};

  if (!externalId) {
    log(`Not actionable, not a card change`, data);
  }

  const pendingRequest = await getPendingRequest(externalId);
  if (!pendingRequest) {
    log(
      `Trello card with externalId=${externalId} not found. Was it already processed?`,
      card,
    );
    return null;
  }
  const {requestId, userId, correlationId} = pendingRequest;

  if (data.old && data.old.due && card.due) {
    const oldDate = parseDate(data.old.due);
    const newDate = parseDate(card.due);
    if (!isSameDay(oldDate, newDate)) {
      await updateRequest({correlationId, dueDate: newDate});
    }

    log(
      `New due date for trello card ${externalId}, ${data.old.due} => ${card.due}`,
    );
  }

  if (!isActionableRequest(body, actionableListIds)) {
    log(`Not actionable`);
    return null;
  }

  const {
    listBefore: {id: previousListId},
    listAfter: {id: listId},
  } = data;

  const info = {
    previousListId,
    previousListIdName: ACTION_SETTINGS_MAP[action].find(
      listName => settings[listName] === previousListId,
    ),
    listId,
    listIdName: ACTION_SETTINGS_MAP[action].find(
      listName => settings[listName] === listId,
    ),
    externalId,
    requestId,
    userId,
    correlationId,
    boardId: settings.selectedBoard,
    companyId,
  };

  if (info.listIdName === 'selectedErrorList') {
    await handleError({
      companyId,
      previousListId,
      externalId,
      boardId: info.boardId,
      correlationId,
      userId,
      requestId,
    });
    return null;
  }

  return info;
}

/**
 *
 * @param {{
 * requestId: string
 * companyId: string
 * previousListId: string
 * externalId: string
 * }} param0
 */
async function getDownloadURL({
  requestId,
  companyId,
  previousListId,
  externalId,
}) {
  const file = await getS3FileInfo({
    awsCredentials,
    Bucket: DATA_UPLOAD_HOLDING_BUCKET,
    Key: requestId,
  });
  if (!file) {
    await labelCard({cardId: externalId, companyId}, LABELS.FILE_MISSING);
    await moveCard({cardId: externalId, to: previousListId, companyId});
    return null;
  }

  await removeLabelsFromCard({cardId: externalId, companyId}, [
    LABELS.ERROR_MISSING,
    LABELS.FILE_MISSING,
  ]);

  await moveFile({
    awsCredentials,
    SrcBucket: DATA_UPLOAD_HOLDING_BUCKET,
    SrcKey: requestId,
    DestBucket: DATA_UPLOAD_BUCKET,
    DestKey: requestId,
  });

  return getS3FileDownloadURL({
    awsCredentials,
    Bucket: DATA_UPLOAD_BUCKET,
    Key: requestId,
  });
}

webhooks.use(verifyRequestAuthenticity);

webhooks.head(`/download-complete/:companyId`, (req, res) =>
  res.status(200).send(),
);
webhooks.post(`/download-complete/:companyId`, async (req, res) => {
  const end = () => res.status(204).send();
  const {companyId} = req.params;

  const info = await getInformation({
    companyId,
    action: ACTIONS.DOWNLOAD,
    body: req.body,
  });

  if (!info) {
    return end();
  }

  let downloadURL;
  if (info.listIdName === 'selectedFinalList') {
    downloadURL = await getDownloadURL(info);
    if (!downloadURL) {
      log(
        `Not downloadURL found for externalId=${info.externalId} and requestId=${info.requestId}`,
      );
      return end();
    }
  }

  await send(
    UpdateRequestStatus.serialize({
      ...info,
      status: STATUSES.DOWNLOAD_READY,
      downloadURL,
    }),
  );

  await fulfillPendingRequest(info.externalId);
  await updateRequest({
    correlationId: info.correlationId,
    status: STATUSES.DOWNLOAD_READY,
    externalId: info.externalId,
  });
  await removeLabelsFromCard({cardId: info.externalId, companyId}, [
    LABELS.ERROR_MISSING,
    LABELS.FILE_MISSING,
  ]);
  await labelCard({cardId: info.externalId, companyId}, LABELS.LOGGED);

  return end();
});

webhooks.head(`/deletion-complete/:companyId`, (req, res) =>
  res.status(200).send(),
);
webhooks.post(`/deletion-complete/:companyId`, async (req, res) => {
  const end = () => res.status(204).send();
  const {companyId} = req.params;

  const info = await getInformation({
    companyId,
    action: ACTIONS.DELETE,
    body: req.body,
  });

  if (!info) {
    return end();
  }

  await send(
    UpdateRequestStatus.serialize({
      ...info,
      status: STATUSES.DELETED,
    }),
  );

  await fulfillPendingRequest(info.externalId);
  await updateRequest({
    correlationId: info.correlationId,
    status: STATUSES.DELETED,
    externalId: info.externalId,
  });
  await removeLabelsFromCard({cardId: info.externalId, companyId}, [
    LABELS.ERROR_MISSING,
    LABELS.FILE_MISSING,
  ]);
  await labelCard({cardId: info.externalId, companyId}, LABELS.LOGGED);

  return end();
});

webhooks.head(`/lookup-complete/:companyId`, (req, res) =>
  res.status(200).send(),
);
webhooks.post(`/lookup-complete/:companyId`, async (req, res) => {
  const end = () => res.status(204).send();
  const {companyId} = req.params;

  const info = await getInformation({
    companyId,
    action: ACTIONS.LOOKUP,
    body: req.body,
  });

  if (!info) {
    return end();
  }

  let downloadURL;
  if (info.listIdName === 'selectedSuccessList') {
    downloadURL = await getDownloadURL(info);
    if (!downloadURL) {
      log(
        `Not downloadURL found for externalId=${info.externalId} and requestId=${info.requestId}`,
      );
      return end();
    }
  }

  await send(
    UpdateRequestStatus.serialize({
      ...info,
      status: downloadURL ? STATUSES.DOWNLOAD_READY : STATUSES.NO_DATA_FOUND,
      downloadURL,
    }),
  );

  await fulfillPendingRequest(info.externalId);
  await updateRequest({
    correlationId: info.correlationId,
    status: downloadURL ? STATUSES.DOWNLOAD_READY : STATUSES.NO_DATA_FOUND,
    externalId: info.externalId,
  });
  await removeLabelsFromCard({cardId: info.externalId, companyId}, [
    LABELS.ERROR_MISSING,
    LABELS.FILE_MISSING,
  ]);
  await labelCard({cardId: info.externalId, companyId}, LABELS.LOGGED);

  return end();
});

webhooks.head(`/do-not-sell-complete/:companyId`, (req, res) =>
  res.status(200).send(),
);
webhooks.post(`/do-not-sell-complete/:companyId`, async (req, res) => {
  const end = () => res.status(204).send();
  const {companyId} = req.params;

  const info = await getInformation({
    companyId,
    action: ACTIONS.DO_NOT_SELL,
    body: req.body,
  });

  if (!info) {
    return end();
  }

  await send(
    UpdateRequestStatus.serialize({
      ...info,
      status: STATUSES.ACKNOWLEDGED,
    }),
  );

  await fulfillPendingRequest(info.externalId);
  await updateRequest({
    correlationId: info.correlationId,
    status: STATUSES.ACKNOWLEDGED,
    externalId: info.externalId,
  });
  await removeLabelsFromCard({cardId: info.externalId, companyId}, [
    LABELS.ERROR_MISSING,
    LABELS.FILE_MISSING,
  ]);
  await labelCard({cardId: info.externalId, companyId}, LABELS.LOGGED);

  return end();
});

webhooks.head(`/rectification-complete/:companyId`, (req, res) =>
  res.status(200).send(),
);
webhooks.post(`/rectification-complete/:companyId`, async (req, res) => {
  const end = () => res.status(204).send();
  const {companyId} = req.params;

  const info = await getInformation({
    companyId,
    action: ACTIONS.RECTIFY,
    body: req.body,
  });

  if (!info) {
    return end();
  }

  await send(
    UpdateRequestStatus.serialize({
      ...info,
      status: STATUSES.ACKNOWLEDGED,
    }),
  );

  await fulfillPendingRequest(info.externalId);
  await updateRequest({
    correlationId: info.correlationId,
    status: STATUSES.ACKNOWLEDGED,
    externalId: info.externalId,
  });
  await removeLabelsFromCard({cardId: info.externalId, companyId}, [
    LABELS.ERROR_MISSING,
    LABELS.FILE_MISSING,
  ]);
  await labelCard({cardId: info.externalId, companyId}, LABELS.LOGGED);

  return end();
});

export default webhooks;
