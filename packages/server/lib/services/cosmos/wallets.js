import {getNewWallet} from '@lunie/cosmos-keys';
import {getOne as getUser, createUser} from '../../models/user';
import omit from 'lodash/omit';

export default async function getWallet(userId) {
  const user = getUser(userId);
  let wallet;

  if (!user) {
    wallet = getNewWallet();
    await createUser(
      userId,
      wallet.cosmosAddress,
      wallet.publicKey,
      wallet.privateKey,
    );
  } else {
    wallet = omit(user, ['id']);
  }

  return wallet;
}
