import {send} from '@datawallet/bus-stop';
import {newCosmosUserChoiceChangeOK} from '@datawallet/bus-stop/lib/messages/cosmos';

import cosmosFetch from '../services/cosmos/cosmos-fetch';
import {
  MsgOptInToUseCase,
  MsgOptOutFromUseCase,
} from '../services/cosmos/messages';
import {sendSignedMessage} from '../services/cosmos/send-signed-message';

export function getCosmosMessage({userId, useCaseId, sender, optIn}) {
  const message = optIn
    ? MsgOptInToUseCase({
        user: userId,
        useCaseId,
        sender,
      })
    : MsgOptOutFromUseCase({
        user: userId,
        useCaseId,
        sender,
      });
  return message;
}

export default async function handleUserChoiceChange(
  {body, correlationId},
  {wallet, cluster},
) {
  const {userId, companyId, useCaseId, optIn} = body;

  const message = getCosmosMessage({
    userId,
    useCaseId,
    sender: wallet.cosmosAddress,
    optIn,
  });

  const txHash = await sendSignedMessage(message, cluster.cosmoRestUrl, wallet);
  const txData = await cosmosFetch(cluster.cosmosRestUrl, `txs/${txHash}`);

  const txDetails = {
    hash: txHash,
    blockNumber: txData.height,
    msg: txData.tx.value.msg[0].type,
    params: txData.tx.value.msg[0].value,
  };

  const {
    useCase: {name},
  } = await cosmosFetch(
    cluster.cosmosRestUrl,
    `permissions/use-cases/${useCaseId}`,
  );

  await send(
    newCosmosUserChoiceChangeOK({
      userId,
      companyId,
      correlationId,
      useCaseId,
      useCaseName: name,
      optIn,
      txDetails,
    }),
  );
}
