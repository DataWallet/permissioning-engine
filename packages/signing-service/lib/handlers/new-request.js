import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

import {MsgNewRequest} from '../services/cosmos/messages';

export default async function handleNewRequest(
  newRequestMessage,
  {accept, reject},
  {wallet, sendSignedMessage, cosmosFetch, log, send},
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
    email,
    requestId,
    type,
    userId,
    origin,
  } = NewRequest.parse(newRequestMessage);

  let txHash;
  try {
    txHash = await sendSignedMessage(
      MsgNewRequest({
        user: userId,
        requestId,
        dataPointGroupIds,
        email,
        action: action || type,
        sender: wallet.cosmosAddress,
      }),
      wallet,
    );
  } catch (e) {
    log.error(e);
  }

  let txData;
  let txDetails = {hash: txHash};
  try {
    txData = await cosmosFetch(`txs/${txHash}`);
    txDetails = {
      hash: txHash,
      blockNumber: txData.height,
      msg: txData.tx.value.msg[0].type,
      params: txData.tx.value.msg[0].value,
    };
  } catch (e) {
    log.error(e);
  }

  const msg = CosmosNewRequestOk.serialize({
    origin,
    type,
    userId,
    companyId,
    requestId,
    publicKey: wallet.publicKey,
    payload: {
      dataPointGroupIds: dataPointGroupIds || [],
      lookupData: lookupData || {},
      email,
    },
    txDetails,
    correlationId,
  });

  try {
    await send(msg);
  } catch (e) {
    log.error(e);
  }

  accept();
}
