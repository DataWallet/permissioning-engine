import {RevokeDraftDeployFromUser} from '@datawallet/bus-stop/lib/messages/roles';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {MsgRemoveAccountFromRole} from '../services/cosmos/messages';
import {adminData} from '../services/cosmos/send-signed-message';

const ADMIN_ROLE = 'Admin';

export default async function revokeDraftDeployFromUser(
  message,
  {accept, reject},
  {log, sendSignedMessage},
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

  const {userId, companyId} = RevokeDraftDeployFromUser.parse(message);

  await sendSignedMessage(
    MsgRemoveAccountFromRole({
      role: ADMIN_ROLE,
      account: userId,
      companyID: companyId,
    }),
    adminData,
  );

  accept();
}
