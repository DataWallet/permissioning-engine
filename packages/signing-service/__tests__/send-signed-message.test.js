import test from 'ava';
import sinon from 'sinon';

import {sendSignedMessageFactory} from '../lib/services/cosmos/send-signed-message';
import * as Cosmos from '../lib/services/cosmos/api';

const wallet = {
  cosmosAddress: 'x',
  publicKey: 'x',
  privateKey: 'x',
};

const cosmosRestUrl = 'x';
const companyId = 'x';
const sender = 'x';

const sleep = n => new Promise(resolve => setTimeout(resolve, n));

test.serial('messages are batched together', async t => {
  const stub = sinon
    .stub(Cosmos.default.prototype, 'send')
    .returns(Promise.resolve('xxx'));

  const sendSignedMessage = sendSignedMessageFactory({
    cosmosRestUrl,
    companyId,
    batchTimeout: 100,
  });

  sendSignedMessage({message: '1'}, wallet);
  sendSignedMessage({message: '2'}, wallet);

  t.true(stub.getCalls().length === 0);

  await sleep(150);

  t.true(stub.getCalls().length === 1);
  t.deepEqual(stub.getCall(0).args[2], [
    {message: '1', value: {companyId, sender}},
    {message: '2', value: {companyId, sender}},
  ]);

  sinon.restore();
});

test.only('messages will be added to next batch if old ones are still sending', async t => {
  const stub = sinon
    .stub(Cosmos.default.prototype, 'send')
    .returns(new Promise(resolve => setTimeout(resolve, 500))); // long running

  const sendSignedMessage = sendSignedMessageFactory({
    cosmosRestUrl,
    companyId,
    batchTimeout: 100,
  });
  sendSignedMessage({message: '1'}, wallet);
  await sleep(150);

  sendSignedMessage({message: '2'}, wallet);
  await sleep(1500);
  t.true(stub.getCalls().length === 2);
  t.deepEqual(stub.getCall(0).args[2], [
    {message: '1', value: {companyId, sender}},
  ]);
  t.true(stub.getCalls().length === 2);
  t.deepEqual(stub.getCall(1).args[2], [
    {message: '2', value: {companyId, sender}},
  ]);

  sinon.restore();
});
