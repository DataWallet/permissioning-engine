import test from 'ava';
import sinon from 'sinon';
import assert from 'assert';

import * as wallet from '../lib/models/wallet';
import * as rbac from '../lib/services/rbac';
import * as wallets from '../lib/services/cosmos/wallets';

import getOrCreateWallet from '../lib/services/cosmos/wallets';

const mockNewWallet = {
  cosmosAddress: 'cosmos1c2wnrks6zu20sxjwx4mlq3dxt29mkrflvsf95g',
  publicKey: '9532b119e9fdac3a90d4dff2d20ba4863012b113cae1e04443a503aba5857737',
  privateKey:
    '03a842b1fdeb27e8d2e3a321be155c6525835ff3f1e66313f097d9955da446c3cb',
};

test('should generate a new wallet for new users', async t => {
  // sinon.stub(wallet, 'createWallet').returns({});
  // sinon.stub(rbac, 'setUserIdentity').returns({});
  // sinon.stub(wallets, 'generateWallet').returns({});
  // sinon.stub(wallet, 'getOne').returns(null);
  // const result = await getOrCreateWallet('new-user');
  // assert.equal(wallet.getOne.calledOnce, true);
  // assert.equal(rbac.setUserIdentity.calledOnce, true);
  // assert.equal(wallet.createWallet.calledOnce, true);
  // //assert.equal(wallets.generateWallet.calledOnce, true);
  // assert.equal(result, mockNewWallet);
});

// test('should return existing wallet for existing users', async () => {
//   const mockWallet = {
//     cosmosAddress: '123',
//     publicKey: '123',
//     privateKey: '123',
//   };

//   sinon.stub(wallet, 'getOne').returns(mockWallet);

//   const result = await getOrCreateWallet('existing-user');

//   //   expect(getOne).toHaveBeenCalledTimes(1);
//   //   expect(getNewWallet).toHaveBeenCalledTimes(0);
//   //   expect(rbac.setUserIdentity).toHaveBeenCalledTimes(0);
//   //   expect(createWallet).toHaveBeenCalledTimes(0);

//   assert.equal(result, mockWallet);
// });
