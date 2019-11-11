import test from 'ava';
import sinon from 'sinon';
import * as busSend from '@datawallet/bus-stop';
import sendMiddlewareFactory from '../../node/bus-middleware/send';

test('forwards logs from logger', async t => {
  const log = {
    getLogs: sinon.mock().returns(['log1', 'log2']),
  };
  const send = sinon.stub(busSend, 'send').returns(Promise.resolve());

  const sendMiddleware = sendMiddlewareFactory({}, {}, {log});

  t.is(typeof sendMiddleware.send, 'function');

  await sendMiddleware.send({body: {}});

  t.deepEqual(send.firstCall.args[0], {
    correlationId: undefined,
    body: {logs: ['log1', 'log2']},
  });

  sinon.restore();
});
