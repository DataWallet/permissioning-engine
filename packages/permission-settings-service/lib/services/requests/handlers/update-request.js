import {CosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {ACTIONS} from '@datawallet/constants/cosmos';

import {
  updateRequest as updateRequestRow,
  createRequest,
  getRequest,
} from '../models/request';
import {createActivityRow} from '../../activity/models/activity';

export default async function updateRequest(message, {accept, reject}, {log}) {
  const report = CosmosUpdateRequestStatusOK.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid CosmosUpdateRequestStatusOK message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const {
    downloadURL,
    error,
    requestId,
    status,
    txDetails,
    userId,
  } = CosmosUpdateRequestStatusOK.parse(message);

  let request = await getRequest(requestId);

  if (!request) {
    request = await createRequest({
      userId,
      status,
      action: ACTIONS.LOOKUP,
      downloadURL,
      error,
      dataPointGroupIds: ['*'],
    }); // likely a lookup request
  } else {
    await updateRequestRow(requestId, status, downloadURL, error);
  }

  const {dataPointGroupIds, action: type} = request;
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

  accept();
}
