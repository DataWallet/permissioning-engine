import omit from 'lodash/omit';
import {
  getOne as getWalletFromDb,
  createWallet as storeWalletInDb,
} from '../../models/wallet';
import {setUserIdentity} from '../rbac';
import {generateWallet} from './lunie';

/* eslint-disable import/prefer-default-export */
export async function getOrCreateWallet(userId) {
  let wallet = await getWalletFromDb(userId);

  if (!wallet) {
    wallet = generateWallet();
    await storeWalletInDb(
      userId,
      wallet.cosmosAddress,
      wallet.publicKey,
      wallet.privateKey,
    );
    await setUserIdentity(userId, wallet.cosmosAddress, false);
    return wallet;
  }

  return omit(wallet, ['id']);
}
