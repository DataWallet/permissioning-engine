import logger from '../logger';

import {updateRequest} from './request-storage';

export async function handleLookup(req) {
  const {requestId, user, link} = req.body;
  logger.info(`handling data lookup complete webhook for ${user}`);
  if (link) {
    await updateRequest(user, requestId, {
      status: 'data_found',
      link,
    });
  } else {
    await updateRequest(user, requestId, {
      status: 'no_data_found',
    });
  }
}

export async function handleDownload(req) {
  const {user, requestId, link} = req.body;
  logger.info(`handling data download complete webhook for ${user}`);
  await updateRequest(user, requestId, {
    status: 'ready',
    link,
  });
  // send to cosmos
}

export async function handleDeletion(req) {
  const {user, requestId} = req.body;
  logger.info(`handling data deletion complete webhook for ${user}`);
  updateRequest(user, requestId, {
    status: 'deleted',
  });
}
