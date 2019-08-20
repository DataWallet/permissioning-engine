import {STATUSES} from '@datawallet/constants/cosmos';
import logger from '../logger';

import {updateRequest, getRequest} from './request-storage';
import {updateUserDataPointRequestGroup} from './cosmos/msgs';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';

export async function handleLookup(req) {
  const {requestId, user, link} = req.body;
  logger.info(`handling data lookup complete webhook for ${user}`);

  const status = link ? STATUSES.DATA_FOUND : STATUSES.NO_DATA_FOUND;
  await updateRequest(user, requestId, {
    status,
    link,
  });

  await sendSignedMessage(
    updateUserDataPointRequestGroup({
      status,
      sender: adminData.cosmosAddress,
      user,
      dataPointGroupId: '',
      dataPointGroupRequestId: requestId,
    }),
  );

  // send email data lookup ready
}

export async function handleDownload(req) {
  const {user, requestId, link} = req.body;
  logger.info(`handling data download complete webhook for ${user}`);
  await updateRequest(user, requestId, {
    status: STATUSES.DOWNLOAD_READY,
    link,
  });

  const {dataPointGroupId} = await getRequest(user, requestId);
  return sendSignedMessage(
    updateUserDataPointRequestGroup({
      status: STATUSES.DOWNLOAD_READY,
      sender: adminData.cosmosAddress,
      user,
      dataPointGroupId,
      dataPointGroupRequestId: requestId,
    }),
  );

  // send email download ready
}

export async function handleDeletion(req) {
  const {user, requestId} = req.body;
  logger.info(`handling data deletion complete webhook for ${user}`);
  await updateRequest(user, requestId, {
    status: STATUSES.DELETED,
  });
  const {dataPointGroupId} = await getRequest(user, requestId);
  return sendSignedMessage(
    updateUserDataPointRequestGroup({
      status: STATUSES.DELETED,
      sender: adminData.cosmosAddress,
      user,
      dataPointGroupId,
      dataPointGroupRequestId: requestId,
    }),
  );

  // send email data deleted
}
