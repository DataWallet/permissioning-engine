import debugConfig from 'debug';

import {send} from '@datawallet/bus-stop';
import {newCosmosRequestOK} from '@datawallet/bus-stop/lib/messages/cosmos';

import {MsgAddDataPointGroupRequestToUser} from '../services/cosmos/messages';
import sendSignedMessage from '../services/cosmos/send-signed-message';

const serviceName = 'signing-service';
const log = debugConfig(`${serviceName}:index`);

export default async function handleNewRequest(
  {body, correlationId},
  {wallet, cluster},
) {
  const {
    userId,
    companyId,
    payload: {dataPointGroupIds, lookupData},
    action,
    type,
    requestId,
  } = body;

  const txHash = await sendSignedMessage(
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

  const txData = await fetch(`${cluster.cosmosRestUrl}/txs/${txHash}`).then(x =>
    x.json(),
  );

  const txDetails = {
    hash: txHash,
    blockNumber: txData.height,
    msg: txData.tx.value.msg[0].type,
    params: txData.tx.value.msg[0].value,
  };

  const msg = newCosmosRequestOK({
    type,
    userId,
    companyId,
    requestId,
    payload: {dataPointGroupIds, lookupData},
    txDetails,
    correlationId,
  });
  await send(msg);
}
