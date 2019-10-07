import {
  setUserIdentity as MsgSetUserIdentity,
  createRole as MsgCreateRole,
  addAccountToRole as MsgAddAccountToRole,
} from './cosmos/msgs';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';

export async function setUserIdentity(user, address, disabled) {
  const action = MsgSetUserIdentity({
    user,
    address,
    disabled,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
}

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
