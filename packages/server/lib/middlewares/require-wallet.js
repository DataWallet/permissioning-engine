import {persistWallet} from '../services/cosmos/wallets';

export default async function requireWallet(req, res, next) {
  try {
    const {userId, wallet} = req.user;
    if (wallet.notPersisted) {
      await persistWallet(userId, wallet);
      delete req.user.wallet.notPersisted;
    }
    next();
  } catch (e) {
    next(e);
  }
}
