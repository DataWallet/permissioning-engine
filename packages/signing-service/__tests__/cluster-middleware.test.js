import test from 'ava';
import sinon from 'sinon';
import {NOT_FOUND} from '@datawallet/bus-stop/lib/errors';

import clusterMiddleware from '../lib/services/cosmos/cluster-middleware';
import * as cluster from '../lib/models/cluster';
import * as sendSignedMessageFactory from '../lib/services/cosmos/send-signed-message';
import * as cosmosFetchFactory from '../lib/services/cosmos/cosmos-fetch';
import * as Cosmos from '../lib/services/cosmos/api';

test.serial('should throw when no cluster exists', async t => {
  sinon.stub(cluster, 'getOne').returns(null);
  const reject = sinon.spy();

  await t.throwsAsync(
    clusterMiddleware(
      {
        body: {companyId: 'companyId'},
      },
      {reject},
    ),
  );

  t.true(
    reject.calledOnceWith({
      condition: NOT_FOUND,
      description: `No cluster for company id companyId`,
    }),
  );

  sinon.restore();
});

test.serial('should return factory functions when all is OK', async t => {
  const sendSignedMessage = 'sendSignedMessage';
  const cosmosFetch = 'cosmosFetch';

  sinon
    .stub(cluster, 'getOne')
    .returns(Promise.resolve({cosmosRestUrl: 'cosmosRestUrl'}));
  sinon
    .stub(sendSignedMessageFactory, 'sendSignedMessageFactory')
    .returns(sendSignedMessage);
  sinon.stub(cosmosFetchFactory, 'default').returns(cosmosFetch);

  const reject = sinon.spy();

  const result = await clusterMiddleware(
    {
      body: {companyId: 'companyId'},
    },
    {reject},
    {},
  );

  const expectedCall = {
    companyId: 'companyId',
    cosmosRestUrl: 'cosmosRestUrl',
  };

  t.true(reject.notCalled);
  t.true(
    sendSignedMessageFactory.sendSignedMessageFactory.calledOnceWith(
      expectedCall,
    ),
  );
  t.true(cosmosFetchFactory.default.calledOnceWith(expectedCall));

  t.deepEqual(result, {
    sendSignedMessage,
    cosmosFetch,
  });
  sinon.restore();
});

test.serial(
  'sendSignedMessage should add admin sender to message if no wallet given',
  async t => {
    const stub = sinon.stub(Cosmos.default.prototype, 'send').returns(
      Promise.resolve({
        included: () => Promise.resolve(),
        hash: 'xxx',
      }),
    );

    const sendSignedMessage = sendSignedMessageFactory.sendSignedMessageFactory(
      {
        cosmosRestUrl: 'cosmosRestUrl',
        companyId: '123',
      },
    );

    const fakeMessage = {
      type: 'fake',
      value: {
        wow: 'fake',
      },
    };
    await sendSignedMessage(fakeMessage);

    t.deepEqual(
      stub.getCall(0).args[0],
      sendSignedMessageFactory.adminData.cosmosAddress,
    );
    t.deepEqual(stub.getCall(0).args[2], [
      {
        ...fakeMessage,
        value: {
          wow: 'fake',
          companyId: '123',
          sender: sendSignedMessageFactory.adminData.cosmosAddress,
        },
      },
    ]);

    sinon.restore();
  },
);

test.serial(
  'sendSignedMessage should add custom wallet properties to message',
  async t => {
    const stub = sinon.stub(Cosmos.default.prototype, 'send').returns(
      Promise.resolve({
        included: () => Promise.resolve(),
        hash: 'xxx',
      }),
    );

    const sendSignedMessage = sendSignedMessageFactory.sendSignedMessageFactory(
      {
        cosmosRestUrl: 'cosmosRestUrl',
        companyId: '123',
      },
    );

    const fakeMessage = {
      type: 'fake',
      value: {
        wow: 'fake',
      },
    };
    await sendSignedMessage(fakeMessage, {
      cosmosAddress: 'xxx',
    });

    t.deepEqual(stub.getCall(0).args[0], 'xxx');
    t.deepEqual(stub.getCall(0).args[2], [
      {
        ...fakeMessage,
        value: {
          wow: 'fake',
          companyId: '123',
          sender: 'xxx',
        },
      },
    ]);
    sinon.restore();
  },
);
