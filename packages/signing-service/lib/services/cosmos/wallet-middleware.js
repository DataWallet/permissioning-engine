import {NewUserPrivateKey} from '@datawallet/bus-stop/lib/messages/user';

import {getOne as getWallet, saveWallet} from '../../models/wallet';
import {generateWallet} from './lunie-wrapper';
import {MsgSetUserIdentity} from './messages';

export default async function walletMiddleware(
  {body: {userId, companyId}},
  _unused,
  prevMiddlewares = {},
) {
  const {log, sendSignedMessage, send} = prevMiddlewares;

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

  try {
    await sendSignedMessage([
      MsgSetUserIdentity({
        user: userId,
        address: newWallet.cosmosAddress,
        disabled: false,
      }),
    ]);
  } catch (e) {
    log.error(e);
  }

  await send(
    NewUserPrivateKey.serialize({
      userId,
      companyId,
      privateKey: newWallet.privateKey,
    }),
  );

  return {
    ...prevMiddlewares,
    wallet: newWallet,
  };
}
