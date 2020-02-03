import {CosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

import {updateRequest as updateRequestRow, getRequest} from '../models/request';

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
    // txDetails,
  } = CosmosUpdateRequestStatusOK.parse(message);

  const request = await getRequest(requestId);
  if (request) {
    await updateRequestRow(requestId, status, downloadURL, error);
  } else {
    log.error('No request found, wtf?', requestId);
    return;
  }

  accept();
}
