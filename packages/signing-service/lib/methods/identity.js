import {MsgSetUserIdentity} from '../services/cosmos/messages';

import sendSignedMessage, {
  adminData,
} from '../services/cosmos/send-signed-message';

/* eslint-disable import/prefer-default-export */
export async function setUserIdentity(user, address, disabled) {
  const action = MsgSetUserIdentity({
    user,
    address,
    disabled,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
}
