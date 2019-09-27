import {getNewWallet as generateNewWallet} from '@lunie/cosmos-keys';
import {
  getOne as getWalletFromDb,
  createWallet as storeWalletInDb,
} from '../../models/wallet';
import omit from 'lodash/omit';

// TODO: Do the same in a nicer way

export default async function getOrCreateWallet(userId) {
  let wallet = getWalletFromDb(userId);

  if (!wallet) {
    wallet = generateNewWallet();
    await storeWalletInDb(
      userId,
      wallet.cosmosAddress,
      wallet.publicKey,
      wallet.privateKey,
    );
    return wallet;
  }

  return omit(wallet, ['id']);
}
