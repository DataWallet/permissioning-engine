import {send} from '@datawallet/bus-stop';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

import {MsgAddDataPointGroupRequestToUser} from '../services/cosmos/messages';

export default async function handleNewRequest(
  newRequestMessage,
  {accept, reject},
  {wallet, sendSignedMessage, cosmosFetch, log},
) {
  const report = NewRequest.validate(newRequestMessage);

  if (report.hasErrors) {
    log.error('Invalid Message:\n%s', report.toString());
    reject({
      condition: PRECONDITION_FAILED,
      description: `Invalid Message: ${report.toString()}`,
    });
    return;
  }

  const {
    action,
    correlationId,
    companyId,
    dataPointGroupIds,
    lookupData,
    requestId,
    type,
    userId,
  } = NewRequest.parse(newRequestMessage);

  let txHash;
  try {
    txHash = await sendSignedMessage(
      MsgAddDataPointGroupRequestToUser({
        user: userId,
        dataPointGroupRequestId: requestId,
        dataPointGroupIds,
        action: action || type,
        sender: wallet.cosmosAddress,
      }),
      wallet,
    );
  } catch (e) {
    log.error(e);
    return;
  }

  let txData;
  try {
<<<<<<< HEAD
    txData = await cosmosFetch(cluster.cosmosRestUrl, `txs/${txHash}`);
=======
    txData = await cosmosFetch(`txs/${txHash}`);
>>>>>>> [signing-service] feat: using injected sendSignedMessage and cosmosFetch
  } catch (e) {
    log.error(e);
    return;
  }

  const txDetails = {
    hash: txHash,
    blockNumber: txData.height,
    msg: txData.tx.value.msg[0].type,
    params: txData.tx.value.msg[0].value,
  };

  const msg = CosmosNewRequestOk.serialize({
    type,
    userId,
    companyId,
    requestId,
    payload: {dataPointGroupIds, lookupData},
    txDetails,
    correlationId,
  });

  try {
    await send(msg);
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
