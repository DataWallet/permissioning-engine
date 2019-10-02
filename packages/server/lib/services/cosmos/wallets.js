import omit from 'lodash/omit';
import {
  getOne as getWalletFromDb,
  createWallet as storeWalletInDb,
} from '../../models/wallet';
import {setUserIdentity} from '../rbac';
import {generateWallet} from './lunie';

export async function getOrGenerateWallet(userId) {
  let wallet = await getWalletFromDb(userId);
  if (!wallet) {
    wallet = {
      ...generateWallet(),
      notPersisted: true,
    };
  }
  return omit(wallet, ['userId']);
}

export async function persistWallet(userId, wallet) {
  await storeWalletInDb(
    userId,
    wallet.cosmosAddress,
    wallet.publicKey,
    wallet.privateKey,
  );
  await setUserIdentity(userId, wallet.cosmosAddress, false);
}
