import {send} from '@datawallet/bus-stop';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

import {MsgAddDataPointGroupRequestToUser} from '../services/cosmos/messages';
import {sendSignedMessage} from '../services/cosmos/send-signed-message';
import cosmosFetch from '../services/cosmos/cosmos-fetch';

export default async function handleNewRequest(
  newRequestMessage,
  {accept, reject},
  {wallet, cluster, log},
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
      cluster.cosmosRestUrl,
      wallet,
    );
  } catch (e) {
    log.error(e);
    return;
  }

  let txData;
  try {
    txData = await cosmosFetch(cluster.cosmosRestUrl, `txs/${txHash}`);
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
