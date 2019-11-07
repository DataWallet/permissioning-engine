import test from 'ava';
import sinon from 'sinon';
import handleUpdateRequest from '../../../../../lib/services/requests/handlers/update-request';

test('invalid message', async t => {
  const message = {};

  const accept = sinon.stub();
  const reject = sinon.stub();
  const log = {error: () => {}};

  await handleUpdateRequest(message, {accept, reject}, {log});

  t.false(accept.called);
  t.true(reject.called);
});
