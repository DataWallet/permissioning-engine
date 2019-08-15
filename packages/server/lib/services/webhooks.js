import logger from '../logger';

import {updateRequest, getRequest} from './request-storage';
import {addDataPointGroupRequestToUser} from '../../scripts/newmsgs';
import sendSignedMessage, {adminData} from './cosmos';

export async function handleLookup(req) {
  const {requestId, user, link} = req.body;
  logger.info(`handling data lookup complete webhook for ${user}`);

  const status = link ? 'data_found' : 'no_data_found';
  await updateRequest(user, requestId, {
    status: 'data_found',
    link,
  });

  await sendSignedMessage(
    addDataPointGroupRequestToUser({
      action: status,
      sender: adminData.cosmosAddress,
      user,
      // dataPointGroupId: '',
      // dataPointGroupRequestId: '',
    }),
  );
}

export async function handleDownload(req) {
  const {user, requestId, link} = req.body;
  logger.info(`handling data download complete webhook for ${user}`);
  await updateRequest(user, requestId, {
    status: 'ready',
    link,
  });

  const {dataPointGroupId} = await getRequest(user, requestId);
  return sendSignedMessage(
    addDataPointGroupRequestToUser({
      action: 'download-ready',
      sender: adminData.cosmosAddress,
      user,
      dataPointGroupId,
      dataPointGroupRequestId: requestId,
    }),
  );
}

export async function handleDeletion(req) {
  const {user, requestId} = req.body;
  logger.info(`handling data deletion complete webhook for ${user}`);
  await updateRequest(user, requestId, {
    status: 'deleted',
  });
  const {dataPointGroupId} = await getRequest(user, requestId);
  return sendSignedMessage(
    addDataPointGroupRequestToUser({
      action: 'deleted',
      sender: adminData.cosmosAddress,
      user,
      dataPointGroupId,
      dataPointGroupRequestId: requestId,
    }),
  );
}
