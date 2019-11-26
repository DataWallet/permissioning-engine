import {RevokeDraftDeployFromUser} from '@datawallet/bus-stop/lib/messages/roles';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {CosmosRevokeDraftDeployFromUserOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {MsgRemoveAccountFromRole} from '../services/cosmos/messages';

const ADMIN_ROLE = 'admin';

export default async function revokeDraftDeployFromUser(
  message,
  {accept, reject},
  {wallet, sendSignedMessage, cosmosFetch, log, send},
) {
  const report = RevokeDraftDeployFromUser.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid RevokeDraftDeployFromUser message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const {userId, companyId, correlationId} = RevokeDraftDeployFromUser.parse(
    message,
  );

  let txHash;
  try {
    txHash = await sendSignedMessage(
      MsgRemoveAccountFromRole({
        role: ADMIN_ROLE,
        account: wallet.cosmosAddress,
      }),
      wallet,
    );
  } catch (e) {
    log.error(e);
    return;
  }

  let txData;
  try {
    txData = await cosmosFetch(`txs/${txHash}`);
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

  const msg = CosmosRevokeDraftDeployFromUserOk.serialize({
    userId,
    companyId,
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
