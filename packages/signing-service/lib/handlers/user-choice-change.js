import {send} from '@datawallet/bus-stop';
import {newCosmosUserChoiceChangeOK} from '@datawallet/bus-stop/lib/messages/cosmos';

import cosmosFetch from '../services/cosmos/cosmos-fetch';
import {
  MsgOptInToUseCase,
  MsgOptOutFromUseCase,
} from '../services/cosmos/messages';
import {sendSignedMessage} from '../services/cosmos/send-signed-message';

export default async function handleUserChoiceChange(
  {body, correlationId},
  {wallet, cluster},
) {
  const {userId, companyId, useCaseId, optIn} = body;

  const message = optIn
    ? MsgOptInToUseCase({
        user: userId,
        useCaseId,
        sender: wallet.cosmosAddress,
      })
    : MsgOptOutFromUseCase({
        user: userId,
        useCaseId,
        sender: wallet.cosmosAddress,
      });

  const txHash = await sendSignedMessage(message, cluster.cosmoRestUrl, wallet);
  const txData = await cosmosFetch(cluster.cosmosRestUrl, `txs/${txHash}`);

  const txDetails = {
    hash: txHash,
    blockNumber: txData.height,
    msg: txData.tx.value.msg[0].type,
    params: txData.tx.value.msg[0].value,
  };

  await send(
    newCosmosUserChoiceChangeOK({
      userId,
      companyId,
      correlationId,
      useCaseId,
      optIn,
      txDetails,
    }),
  );
}
