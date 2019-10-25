// import fetch from 'isomorphic-fetch';
import {Router} from 'express';
import {createHmac, timingSafeEqual} from 'crypto';

import {isLive, isDev} from '@datawallet/constants/environment';
import {
  ADMIN_SERVICE_URL,
  DATA_UPLOAD_BUCKET,
} from '@datawallet/constants/urls';
import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import {send} from '@datawallet/bus-stop';
import getS3FileDownloadURL from '@datawallet/common/node/aws/get-s3-file-download-url';
import {updateRequestStatus} from '@datawallet/bus-stop/lib/messages/request';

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
  moveCard,
  fetchTrello,
  getCredentials,
  LABELS,
} from '../../providers/trello';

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

    return (
      listAfter &&
      listBefore.id !== listAfter.id &&
      listIds.some(listId => listAfter.id === listId)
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

webhooks.use(verifyRequestAuthenticity);

webhooks.head(`/download-complete/:companyId`, (req, res) =>
  res.status(200).send(),
);
webhooks.post(`/download-complete/:companyId`, async (req, res) => {
  const end = () => res.status(204).send();

  const {companyId} = req.params;
  const companySettings = await getSettings(companyId, PROVIDER_NAME);
  const lookupSettings = companySettings.find(
    x => x.action === ACTIONS.DOWNLOAD,
  );

  if (!lookupSettings || !lookupSettings.settings) {
    // todo could something be fucked if this scenario happens?
    return end();
  }

  const {settings} = lookupSettings;
  if (!isActionableRequest(req.body, [settings.selectedFinalList])) {
    return end();
  }
  const {data} = req.body.action;
  const {id: listId} = data.listAfter;
  const {card} = data;
  const {id: externalId} = card;
  const {requestId, userId} = await getPendingRequest(externalId);

  let downloadURL;
  try {
    downloadURL =
      listId === settings.selectedFinalList
        ? await getS3FileDownloadURL({
            Bucket: DATA_UPLOAD_BUCKET,
            Key: requestId,
            awsCredentials,
          })
        : null;
  } catch (e) {
    if (e.message === 'File not found') {
      await labelCard({cardId: card.id, companyId});
      await moveCard({cardId: card.id, to: data.listBefore.id, companyId});
    }

    return end();
  }

  await send(
    updateRequestStatus({
      requestId,
      companyId,
      userId,
      status: STATUSES.DOWNLOAD_READY,
      downloadURL,
    }),
  );

  await fulfillPendingRequest(externalId);

  return end();
});

webhooks.head(`/deletion-complete/:companyId`, (req, res) =>
  res.status(200).send(),
);
webhooks.post(`/deletion-complete/:companyId`, async (req, res) => {
  const end = () => res.status(204).send();

  const {companyId} = req.params;
  const companySettings = await getSettings(companyId, PROVIDER_NAME);
  const lookupSettings = companySettings.find(x => x.action === ACTIONS.DELETE);

  if (!lookupSettings || !lookupSettings.settings) {
    // todo could something be fucked if this scenario happens?
    return end();
  }

  const {settings} = lookupSettings;
  if (!isActionableRequest(req.body, [settings.selectedFinalList])) {
    return end();
  }
  const {data} = req.body.action;
  const {card} = data;
  const {id: externalId} = card;
  const {requestId, userId} = await getPendingRequest(externalId);

  await send(
    updateRequestStatus({
      requestId,
      companyId,
      userId,
      status: STATUSES.DELETED,
    }),
  );

  await fulfillPendingRequest(externalId);

  return end();
});

webhooks.head(`/lookup-complete/:companyId`, (req, res) =>
  res.status(200).send(),
);
webhooks.post(`/lookup-complete/:companyId`, async (req, res) => {
  const end = () => res.status(204).send();

  const {companyId} = req.params;
  const companySettings = await getSettings(companyId, PROVIDER_NAME);
  const lookupSettings = companySettings.find(x => x.action === ACTIONS.LOOKUP);

  if (!lookupSettings || !lookupSettings.settings) {
    // todo could something be fucked if this scenario happens?
    return end();
  }

  const {settings} = lookupSettings;
  if (
    !isActionableRequest(req.body, [
      settings.selectedSuccessList,
      settings.selectedFailureList,
      settings.selectedErrorList,
    ])
  ) {
    return end();
  }

  const {data} = req.body.action;
  const {id: listId} = data.listAfter;
  const {card} = data;
  const {id: externalId} = card;
  const {requestId, userId, correlationId} = await getPendingRequest(
    externalId,
  );

  const {accessToken} = await getCredentials({companyId});

  if (listId === settings.selectedErrorList) {
    // https://developers.trello.com/docs/getting-started-custom-fields#section-custom-field-values-on-cards
    const [boardItems, {customFieldItems: cardItems}] = await Promise.all([
      fetchTrello({
        path: `/boards/${settings.selectedBoard}/customFields`,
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

    const errorField = boardItems.find(
      ({name}) => name.toLowerCase() === 'error',
    );
    if (!errorField) {
      // no integration enabled...
      return end();
    }
    const {id} = errorField;

    if (cardItems.length === 0) {
      await labelCard({cardId: card.id, companyId}, LABELS.ERROR_MISSING);
      await moveCard({cardId: card.id, to: data.listBefore.id, companyId});
      return end();
    }

    const {
      value: {text: error},
    } = cardItems.find(i => i.idCustomField === id);

    await send(
      updateRequestStatus({
        correlationId,
        userId,
        requestId,
        companyId,
        error,
        status: STATUSES.ERROR,
      }),
    );
    await fulfillPendingRequest(externalId);
    return end();
  }

  let downloadURL;
  try {
    downloadURL =
      listId === settings.selectedSuccessList
        ? await getS3FileDownloadURL({
            Bucket: DATA_UPLOAD_BUCKET,
            Key: requestId,
            awsCredentials,
          })
        : null;
  } catch (e) {
    if (e.message === 'File not found') {
      await labelCard({cardId: card.id, companyId}, LABELS.FILE_MISSING);
      await moveCard({cardId: card.id, to: data.listBefore.id, companyId});
    }

    return end();
  }

  await send(
    updateRequestStatus({
      correlationId,
      userId,
      requestId,
      companyId,
      status:
        listId === settings.selectedSuccessList
          ? STATUSES.DOWNLOAD_READY
          : STATUSES.NO_DATA_FOUND,
      downloadURL,
    }),
  );

  await fulfillPendingRequest(externalId);

  return end();
});

export default webhooks;
