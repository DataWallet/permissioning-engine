import {sendSignedMessage, adminData} from '../cosmos';
import {createWallet} from './models/wallet';
import {setUserIdentity as MsgSetUserIdentity} from './messages';

async function setUserIdentity(user, address, disabled) {
  const action = MsgSetUserIdentity({
    user,
    address,
    disabled,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
}

async function persistWallet(userId, wallet) {
  await createWallet(
    userId,
    wallet.cosmosAddress,
    wallet.publicKey,
    wallet.privateKey,
  );
  await setUserIdentity(userId, wallet.cosmosAddress, false);
}

export default async function requireWallet(req, res, next) {
  try {
    const {userId, wallet} = req.user;
    if (wallet.notPersisted) {
      await persistWallet(userId, wallet);
      delete req.user.wallet.notPersisted;
    }
    next();
  } catch (e) {
    next(e);
  }
}
