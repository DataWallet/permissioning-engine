import {ACTIONS} from '@datawallet/constants/cosmos';

import {
  updateRequest as updateRequestRow,
  createRequest,
  getRequest,
} from '../models/request';
import {createActivityRow} from '../../activity/models/activity';

export default async function updateRequest(message) {
  const {
    requestId,
    downloadURL,
    status,
    error,
    userId,
    txDetails,
  } = message.body;
  const request = await getRequest(requestId);
  if (!request) {
    await createRequest({
      userId,
      status,
      action: ACTIONS.LOOKUP,
      downloadURL,
      error,
      dataPointGroupIds: ['*'],
    }); // likely a lookup request
    return;
  }
  const {dataPointGroupIds, action: type} = request;

  await updateRequestRow(requestId, status, downloadURL, error);
  await createActivityRow({
    userId,
    payload: {
      dataPointGroupIds,
      type,
      requestId,
      status,
    },
    txDetails,
  });
}
