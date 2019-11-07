import test from 'ava';
import sinon from 'sinon';
import handleCosmosNewRequestOk from '../../../lib/bus-handlers/cosmos-new-request-ok';

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handleCosmosNewRequestOk(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
