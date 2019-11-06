import {getOne as getWallet, createWallet} from '../../models/wallet';
import {generateWallet} from './lunie-wrapper';
import {MsgSetUserIdentity} from './messages';
import {adminData} from './send-signed-message';

export default async function walletMiddleware(
  {body: {userId, companyId}},
  _unused,
  prevMiddlewares = {},
) {
  const wallet = await getWallet(userId);
  if (wallet) {
    return {
      ...prevMiddlewares,
      wallet,
    };
  }

  const newWallet = generateWallet();
  await createWallet(
    userId,
    companyId,
    newWallet.cosmosAddress,
    newWallet.publicKey,
    newWallet.privateKey,
  );

  const {sendSignedMessage} = prevMiddlewares;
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
