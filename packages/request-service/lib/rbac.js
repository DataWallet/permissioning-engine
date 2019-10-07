import {setUserIdentity as MsgSetUserIdentity} from './cosmos/msgs';
import sendSignedMessage, {adminData} from './cosmos/send-signed-msg';

// eslint-disable-next-line import/prefer-default-export
export async function setUserIdentity(user, address, disabled) {
  const action = MsgSetUserIdentity({
    user,
    address,
    disabled,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
}
