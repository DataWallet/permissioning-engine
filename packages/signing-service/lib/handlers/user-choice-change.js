import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {CosmosUserChoiceChangeOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';

import {MsgChangeUserChoice} from '../services/cosmos/messages';

import {getTransaction} from '../methods/transactions';

export function getCosmosMessage({userId, choosableId, choosableType, optIn}) {
  const message = MsgChangeUserChoice({
    user: userId,
    choosableId,
    choosableType,
    optedIn: optIn,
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
    choosableId,
    choosableType,
    userId,
    email,
    choiceId,
    useAdminWallet,
  } = UserChoiceChange.parse({
    body,
  });

  const message = getCosmosMessage({
    userId,
    choosableId,
    choosableType,
    optIn,
  });

  let txHash;
  try {
    const args = useAdminWallet ? [message] : [message, wallet];
    txHash = await sendSignedMessage(...args);
  } catch (e) {
    log.error(
      new Error(
        `Error while sending opt-in/out message to cosmos: ${e.message}`,
      ),
    );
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

  try {
    await send(
      CosmosUserChoiceChangeOk.serialize({
        companyId,
        correlationId,
        optIn,
        txDetails,
        choosableId,
        choosableType,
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
