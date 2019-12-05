import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';

import {
  MsgOptInToUseCase,
  MsgOptOutFromUseCase,
} from '../services/cosmos/messages';

import {getTransaction} from '../methods/transactions';

export function getCosmosMessage({userId, useCaseId, optIn}) {
  const message = optIn
    ? MsgOptInToUseCase({
        user: userId,
        useCaseId,
      })
    : MsgOptOutFromUseCase({
        user: userId,
        useCaseId,
      });
  return message;
}

export default async function handleUserChoiceChange(
  {body, correlationId},
  {accept, reject},
  {wallet, log, sendSignedMessage, cosmosFetch, send},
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

  const {
    companyId,
    optIn,
    useCaseId,
    userId,
    email,
    choiceId,
  } = UserChoiceChange.parse({
    body,
  });

  const message = getCosmosMessage({
    userId,
    useCaseId,
    optIn,
  });

  let txHash;
  try {
    txHash = await sendSignedMessage(message, wallet);
  } catch (e) {
    log.error(
      new Error(
        `Error while sending opt-in/out message to cosmos: ${e.message}`,
      ),
    );
    return;
  }

  let txDetails = {txHash};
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

  try {
    await send(
      CosmosUserChoiceChangeOk.serialize({
        companyId,
        correlationId,
        optIn,
        txDetails,
        useCaseId,
        userId,
        email,
        choiceId,
      }),
    );
  } catch (e) {
    log.error(e);
  }

  accept();
}
