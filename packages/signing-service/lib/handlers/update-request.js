import {CosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';
import {UpdateRequestStatus} from '@datawallet/bus-stop/lib/messages/request';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

import {MsgUpdateUserDataPointGroupRequest} from '../services/cosmos/messages';
import {adminData} from '../services/cosmos/send-signed-message';
import {getTransaction} from '../methods/transactions';

export default async function handleUpdateRequest(
  updateRequestMessage,
  {accept, reject},
  {log, sendSignedMessage, cosmosFetch, send},
) {
  const report = UpdateRequestStatus.validate(updateRequestMessage);

  if (report.hasErrors) {
    log.error('Invalid Message:\n%s', report.toString());
    reject({
      condition: PRECONDITION_FAILED,
      description: `Invalid Message: ${report.toString()}`,
    });
    return;
  }

  const {
    companyId,
    correlationId,
    downloadURL,
    error,
    requestId,
    status,
    userId,
  } = UpdateRequestStatus.parse(updateRequestMessage);

  let txHash;
  try {
    txHash = await sendSignedMessage(
      MsgUpdateUserDataPointGroupRequest({
        user: userId,
        dataPointGroupRequestId: requestId,
        error,
        status,
      }),
      adminData,
    );
  } catch (e) {
    log.error(e);
  }

  let txDetails = {hash: txHash};
  try {
    const txData = await getTransaction(cosmosFetch, txHash);
    txDetails = {
      hash: txHash,
      blockNumber: txData.height,
      msg: txData.tx.value.msg[0].type,
      params: txData.tx.value.msg[0].value,
    };
  } catch (e) {
    log.error(e);
  }

  const msg = CosmosUpdateRequestStatusOK.serialize({
    companyId,
    correlationId,
    downloadURL,
    error,
    requestId,
    status,
    txDetails,
    userId,
  });

  await send(msg);

  accept();
}
