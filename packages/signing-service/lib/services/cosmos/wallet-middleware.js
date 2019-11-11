import {getOne as getWallet, saveWallet} from '../../models/wallet';
import {generateWallet} from './lunie-wrapper';
import {MsgSetUserIdentity} from './messages';
import {adminData} from './send-signed-message';

export default async function walletMiddleware(
  {body: {userId, companyId}},
  _unused,
  prevMiddlewares = {},
) {
  const {log, sendSignedMessage} = prevMiddlewares;

  const wallet = await getWallet(userId);
  if (wallet) {
    log.debug('found wallet for user');
    return {
      ...prevMiddlewares,
      wallet,
    };
  }

  log.debug('generating new wallet for user');

  const newWallet = generateWallet();
  await saveWallet(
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
  );

  return {
    ...prevMiddlewares,
    wallet: newWallet,
  };
}
