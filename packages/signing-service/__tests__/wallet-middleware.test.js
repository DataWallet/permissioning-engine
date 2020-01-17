import test from 'ava';
import sinon from 'sinon';
import walletMiddleware from '../lib/services/cosmos/wallet-middleware';
import * as wallet from '../lib/models/wallet';
import * as lunie from '../lib/services/cosmos/lunie-wrapper';

const mockGeneratedWallet = {
  cosmosAddress: 'cosmos1c2wnrks6zu20sxjwx4mlq3dxt29mkrflvsf95g',
  publicKey: '9532b119e9fdac3a90d4dff2d20ba4863012b113cae1e04443a503aba5857737',
  privateKey:
    '03a842b1fdeb27e8d2e3a321be155c6525835ff3f1e66313f097d9955da446c3cb',
};

test.serial('should generate a new wallet for new users', async t => {
  sinon.stub(wallet, 'getOne').returns(null);
  sinon.stub(wallet, 'saveWallet').returns(null);
  sinon.stub(lunie, 'generateWallet').returns(mockGeneratedWallet);
  const sendSignedMessage = sinon.mock();
  const send = sinon.mock();

  const result = await walletMiddleware(
    {
      body: {userId: 'userId', companyId: 'companyId'},
    },
    {},
    {sendSignedMessage, send, log: {debug: () => {}}},
  );

  t.true(wallet.getOne.calledOnce);
  t.true(wallet.saveWallet.calledOnce);
  t.true(lunie.generateWallet.calledOnce);
  t.true(sendSignedMessage.calledOnce);
  t.true(send.calledOnce);
  t.is(send.getCall(0).args[0].body.privateKey, mockGeneratedWallet.privateKey);
  t.is(send.getCall(0).args[0].body.userId, 'userId');

  t.deepEqual(result.wallet, mockGeneratedWallet);

  sinon.restore();
});

test.serial('should return an existing wallet for existing users', async t => {
  const mockExistingWallet = {
    cosmosAddress: 'cosmos1lrhcl7w3j0mdzsnmsxxjywcjvqshpjfecpz7dv',
    publicKey:
      '022a826f9c079f6292d4ed3e3a7ab587f577486346b7ce804dff40e00ffcdddbac',
    privateKey:
      '15d0d4225709aa87a03af47db8255ff8b301649167e8a831272ce21bda1240fd',
  };

  sinon.stub(wallet, 'getOne').returns(mockExistingWallet);
  sinon.stub(wallet, 'saveWallet').returns(null);
  sinon.stub(lunie, 'generateWallet').returns({});

  const sendSignedMessage = sinon.mock();

  const result = await walletMiddleware(
    {
      body: {userId: 'userId', companyId: 'companyId'},
    },
    {},
    {sendSignedMessage, log: {debug: () => {}}},
  );

  t.true(wallet.getOne.calledOnce);
  t.true(wallet.saveWallet.notCalled);
  t.true(lunie.generateWallet.notCalled);
  t.true(sendSignedMessage.notCalled);

  t.deepEqual(result.wallet, mockExistingWallet);

  sinon.restore();
});
