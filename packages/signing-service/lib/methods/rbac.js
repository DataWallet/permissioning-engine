import {MsgCreateRole, MsgAddAccountToRole} from '../services/cosmos/messages';

import sendSignedMessage, {
  adminData,
} from '../services/cosmos/send-signed-message';

export async function createRole(name, description) {
  const action = MsgCreateRole({
    name,
    description,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
}

export async function addAccountToRole(role, account) {
  const action = MsgAddAccountToRole({
    role,
    account,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
}
