import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {send} from '@datawallet/bus-stop';
import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';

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
  const report = UserChoiceChange.validate({body});
  if (report.hasErrors) {
    const errorMessage = `Invalid UserChoiceChange message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const {companyId, optIn, useCaseId, userId} = UserChoiceChange.parse({body});

  const message = getCosmosMessage({
    userId,
    useCaseId,
    sender: wallet.cosmosAddress,
    optIn,
  });

  let txHash;
  try {
    txHash = await sendSignedMessage(message, cluster.cosmosRestUrl, wallet);
  } catch (e) {
    log.error(
      new Error(
        `Error while sending opt-in/out message to cosmos: ${e.message}`,
      ),
    );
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
    return;
  }

  const {
    useCase: {name},
  } = cosmosResult;

  try {
    await send(
      CosmosUserChoiceChangeOk.serialize({
        companyId,
        correlationId,
        optIn,
        txDetails,
        useCaseId,
        useCaseName: name,
        userId,
      }),
    );
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
