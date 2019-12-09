import {getOne as getWallet, saveWallet} from '../../models/wallet';
import {generateWallet} from './lunie-wrapper';
import {MsgSetUserIdentity} from './messages';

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

  await sendSignedMessage([
    MsgSetUserIdentity({
      user: userId,
      address: newWallet.cosmosAddress,
      disabled: false,
    }),
    // TODO: Get the use cases with their defaults from the bus, after being sent by the AdminService
    // MsgSetDefaultChoices({
    //   userId,
    //   [{useCaseId: 1, optedIn: true}], //choices
    // }),
  ]);

  return {
    ...prevMiddlewares,
    wallet: newWallet,
  };
}
