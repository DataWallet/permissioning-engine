import {send} from '@datawallet/bus-stop';
import {newCosmosUpdateRequestStatusOK} from '@datawallet/bus-stop/lib/messages/cosmos';

import {getOne as getCluster} from '../models/cluster';
import {MsgUpdateUserDataPointRequestGroup} from '../services/cosmos/messages';
import sendSignedMessage, {
  adminData,
} from '../services/cosmos/send-signed-message';

export default async function handleUpdateRequest({body, correlationId}) {
  const {requestId, companyId, userId, status, downloadURL} = body;
  const {cosmosRestUrl} = await getCluster(companyId);

  const txHash = await sendSignedMessage(
    MsgUpdateUserDataPointRequestGroup({
      user: userId,
      dataPointGroupRequestId: requestId,
      status,
      sender: adminData.cosmosAddress,
    }),
    cosmosRestUrl,
    adminData,
  );

  const txData = await fetch(`${cosmosRestUrl}/txs/${txHash}`).then(x =>
    x.json(),
  );

  const msg = newCosmosUpdateRequestStatusOK({
    companyId,
    requestId,
    userId,
    status,
    downloadURL,
    txDetails: {
      hash: txHash,
      blockNumber: txData.height,
      msg: txData.tx.value.msg[0].type,
      params: txData.tx.value.msg[0].value,
    },
    correlationId,
  });
  await send(msg);
}
