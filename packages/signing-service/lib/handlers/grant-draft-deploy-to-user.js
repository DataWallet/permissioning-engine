import {GrantDraftDeployToUser} from '@datawallet/bus-stop/lib/messages/roles';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {MsgAddAccountToRole} from '../services/cosmos/messages';
import {CosmosGrantDraftDeployToUserOk} from '@datawallet/bus-stop/lib/messages/cosmos';

const ADMIN_ROLE = 'Admin';

export default async function grantDraftDeployToUser(
  message,
  {accept, reject},
  {wallet, sendSignedMessage, cosmosFetch, log, send},
) {
  const report = GrantDraftDeployToUser.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid GrantDraftDeployToUser message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const {userId, companyId, correlationId} = GrantDraftDeployToUser.parse(
    message,
  );

  let txHash;
  try {
    txHash = await sendSignedMessage(
      MsgAddAccountToRole({
        role: ADMIN_ROLE,
        account: wallet.cosmosAddress,
      }),
      wallet,
    );
  } catch (e) {
    log.error(e);
    return;
  }

  console.log({txHash});

  let txData;
  try {
    txData = await cosmosFetch(`txs/${txHash}`);
  } catch (e) {
    log.error(e);
    return;
  }

  console.log({txData});

  const txDetails = {
    hash: txHash,
    blockNumber: txData.height,
    msg: txData.tx.value.msg[0].type,
    params: txData.tx.value.msg[0].value,
  };

  console.log({txDetails});

  const msg = CosmosGrantDraftDeployToUserOk.serialize({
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
