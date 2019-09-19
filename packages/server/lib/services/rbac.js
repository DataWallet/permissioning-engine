import {
  setUserIdentity as actSetUserIdentity,
  createRole as actCreateRole,
  addAccountToRole as actAddAccountToRole,
} from './cosmos/msgs';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';

export async function setUserIdentity(user, address, disabled) {
  const action = actSetUserIdentity({
    user,
    address,
    disabled,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
}

export async function createRole(name, description) {
  const action = actCreateRole({
    name,
    description,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
}

export async function addAccountToRole(role, account) {
  const action = actAddAccountToRole({
    role,
    account,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
}
