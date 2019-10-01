import test from 'ava';
import sinon from 'sinon';
import {getOrCreateWallet} from '../lib/services/cosmos/wallets';
import * as wallet from '../lib/models/wallet';
import * as rbac from '../lib/services/rbac';
import * as lunie from '../lib/services/cosmos/lunie';

const mockGeneratedWallet = {
  cosmosAddress: 'cosmos1c2wnrks6zu20sxjwx4mlq3dxt29mkrflvsf95g',
  publicKey: '9532b119e9fdac3a90d4dff2d20ba4863012b113cae1e04443a503aba5857737',
  privateKey:
    '03a842b1fdeb27e8d2e3a321be155c6525835ff3f1e66313f097d9955da446c3cb',
};

test.serial('should generate a new wallet for new users', async t => {
  sinon.stub(wallet, 'createWallet').returns({});
  sinon.stub(rbac, 'setUserIdentity').returns({});
  sinon.stub(lunie, 'generateWallet').returns(mockGeneratedWallet);
  sinon.stub(wallet, 'getOne').returns(null);

  const result = await getOrCreateWallet('new-user');

  t.true(wallet.getOne.calledOnce);
  t.true(rbac.setUserIdentity.calledOnce);
  t.true(wallet.createWallet.calledOnce);
  t.true(lunie.generateWallet.calledOnce);

  t.deepEqual(result, mockGeneratedWallet);

  sinon.restore();
});

test.serial('should return existing wallet for existing users', async t => {
  const mockExistingWallet = {
    cosmosAddress: 'cosmos1lrhcl7w3j0mdzsnmsxxjywcjvqshpjfecpz7dv',
    publicKey:
      '022a826f9c079f6292d4ed3e3a7ab587f577486346b7ce804dff40e00ffcdddbac',
    privateKey:
      '15d0d4225709aa87a03af47db8255ff8b301649167e8a831272ce21bda1240fd',
  };

  sinon.stub(wallet, 'createWallet').returns({});
  sinon.stub(rbac, 'setUserIdentity').returns({});
  sinon.stub(lunie, 'generateWallet').returns(mockGeneratedWallet);
  sinon.stub(wallet, 'getOne').returns(mockExistingWallet);

  const result = await getOrCreateWallet('existing-user');

  t.true(wallet.getOne.calledOnce);
  t.true(rbac.setUserIdentity.notCalled);
  t.true(wallet.createWallet.notCalled);
  t.true(lunie.generateWallet.notCalled);

  t.deepEqual(result, mockExistingWallet);

  sinon.restore();
});
