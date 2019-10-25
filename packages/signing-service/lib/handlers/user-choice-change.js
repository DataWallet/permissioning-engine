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
  {accept, reject},
  {wallet, cluster, log},
) {
  const {userId, companyId, useCaseId, optIn} = body;

  const message = getCosmosMessage({
    userId,
    useCaseId,
    sender: wallet.cosmosAddress,
    optIn,
  });

  let txHash;
  try {
    txHash = await sendSignedMessage(message, cluster.cosmoRestUrl, wallet);
  } catch (e) {
    log.error(
      new Error(
        `Error while sending opt-in/out message to cosmos: ${e.message}`,
      ),
    );
    reject();
    return;
  }

  let txData;
  try {
    txData = await cosmosFetch(cluster.cosmosRestUrl, `txs/${txHash}`);
  } catch (e) {
    log.error(e);
    reject();
    return;
  }

  const txDetails = {
    hash: txHash,
    blockNumber: txData.height,
    msg: txData.tx.value.msg[0].type,
    params: txData.tx.value.msg[0].value,
  };

  // todo: once we're saving the use cases in the permission
  // settings service we don't have to send useCaseName
  let cosmosResult;
  try {
    cosmosResult = await cosmosFetch(
      cluster.cosmosRestUrl,
      `permissions/use-cases/${useCaseId}`,
    );
  } catch (e) {
    log.error(e);
    reject();
    return;
  }

  const {
    useCase: {name},
  } = cosmosResult;

  try {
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
  } catch (e) {
    log.error(e);
    reject();
    return;
  }
  accept();
}
