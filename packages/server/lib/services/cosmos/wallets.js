import {getNewWallet} from '@lunie/cosmos-keys';
import omit from 'lodash/omit';
import {
  getOne as getWalletFromDb,
  createWallet as storeWalletInDb,
} from '../../models/wallet';
import {setUserIdentity} from '../rbac';

export default async function getOrCreateWallet(userId) {
  let wallet = await getWalletFromDb(userId);

  if (!wallet) {
    wallet = getNewWallet();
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
