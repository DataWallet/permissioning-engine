import {ChangeCanDeployDraft} from '@datawallet/bus-stop/lib/messages/roles';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {CosmosChangeCanDeployDraftOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import {MsgSetAccountInRole} from '../services/cosmos/messages';

const ADMIN_ROLE = 'admin';

export default async function changeCanDeployDraft(
  message,
  {accept, reject},
  {wallet, sendSignedMessage, cosmosFetch, log, send},
) {
  const report = ChangeCanDeployDraft.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid ChangeCanDeployDraft message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const {
    userId,
    permission,
    companyId,
    correlationId,
  } = ChangeCanDeployDraft.parse(message);

  let txHash;
  try {
    txHash = await sendSignedMessage(
      MsgSetAccountInRole({
        role: ADMIN_ROLE,
        account: wallet.cosmosAddress,
        hasRole: permission,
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

  const msg = CosmosChangeCanDeployDraftOk.serialize({
    userId,
    permission,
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
