import {getNewWallet} from '@lunie/cosmos-keys';
import {addWallet, getWallet} from './user-keys-storage';

export default async function getOrCreateWallet(userId) {
  let wallet = await getWallet(userId);

  if (!wallet) {
    wallet = getNewWallet();
    await addWallet(userId, wallet);
  }

  return wallet;
}
