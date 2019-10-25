import omit from 'lodash/omit';
import {getOne as getWallet, createWallet} from '../../models/wallet';
import {getOne as getCluster} from '../../models/cluster';
import {setUserIdentity} from '../../methods/identity';
import {generateWallet} from './lunie-wrapper';
import {MsgSetUserIdentity} from './messages';
import {sendSignedMessage, adminData} from './send-signed-message';

export async function getOrGenerateWallet(userId) {
  let wallet = await getWallet(userId);
  if (!wallet) {
    wallet = {
      ...generateWallet(),
      notPersisted: true,
    };
  }
  return omit(wallet, ['userId']);
}

export async function persistWallet(userId, companyId, wallet) {
  await createWallet(
    userId,
    companyId,
    wallet.cosmosAddress,
    wallet.publicKey,
    wallet.privateKey,
  );
  await setUserIdentity(userId, wallet.cosmosAddress, false);
}

export async function ensureUserExists(
  {body: {userId, companyId}},
  _unused,
  prevMiddlewares = {},
) {
  const wallet = await getWallet(userId);
  const cluster = await getCluster(companyId);
  if (wallet) {
    return {...prevMiddlewares, wallet, cluster};
  }

  const newWallet = generateWallet();
  await createWallet(
    userId,
    companyId,
    newWallet.cosmosAddress,
    newWallet.publicKey,
    newWallet.privateKey,
  );
  await sendSignedMessage(
    MsgSetUserIdentity({
      user: userId,
      address: newWallet.cosmosAddress,
      disabled: false,
      sender: adminData.cosmosAddress,
    }),
    cluster.cosmosRestUrl,
  );

  return {...prevMiddlewares, wallet: newWallet, cluster};
}
