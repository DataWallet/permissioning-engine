import {GrantDraftDeployToUser} from '@datawallet/bus-stop/lib/messages/roles';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {MsgAddAccountToRole} from '../services/cosmos/messages';
import {adminData} from '../services/cosmos/send-signed-message';

const ADMIN_ROLE = 'Admin';

export default async function grantDraftDeployToUser(
  message,
  {accept, reject},
  {log, sendSignedMessage},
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

  const {userId, companyId} = GrantDraftDeployToUser.parse(message);

  await sendSignedMessage(
    MsgAddAccountToRole({
      role: ADMIN_ROLE,
      account: userId,
      companyID: companyId,
    }),
    adminData,
  );

  accept();
}
