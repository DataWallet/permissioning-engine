import test from 'ava';
import sinon from 'sinon';
import {NOT_FOUND} from '@datawallet/bus-stop/lib/errors';

import clusterMiddleware from '../lib/services/cosmos/cluster-middleware';
import * as cluster from '../lib/models/cluster';
import * as sendSignedMessageFactory from '../lib/services/cosmos/send-signed-message';
import * as cosmosFetchFactory from '../lib/services/cosmos/cosmos-fetch';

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

  t.true(reject.notCalled);
  t.true(
    sendSignedMessageFactory.sendSignedMessageFactory.calledOnceWith(
      'cosmosRestUrl',
    ),
  );
  t.true(cosmosFetchFactory.default.calledOnceWith('cosmosRestUrl'));

  t.deepEqual(result, {
    sendSignedMessage,
    cosmosFetch,
  });
  sinon.restore();
});
