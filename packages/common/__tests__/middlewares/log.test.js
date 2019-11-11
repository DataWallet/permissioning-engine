import test from 'ava';
import sinon from 'sinon';
import * as winston from 'winston';
import logMiddlewareFactory from '../../node/bus-middleware/log';

const mockLogger = () => {
  sinon.stub(winston, 'createLogger').returns({
    child: {
      debug: sinon.mock(),
      info: sinon.mock(),
      warn: sinon.mock(),
      error: sinon.mock(),
    },
  });
};

test('logger keeps track of logs and they are returned by getLogs', async t => {
  mockLogger();

  const logMiddleware = logMiddlewareFactory({
    serviceName: 'service1',
    topic: 'my-topic',
  });
  const {log} = logMiddleware(
    {
      correlationId: 'xxx',
      body: {userId: 'yyy'},
    },
    {},
    {},
  );

  log.debug('hello');
  log.debug('there');

  const logs = log.getLogs();
  t.deepEqual(logs, [
    {
      level: 'debug',
      payload: ['hello'],
    },
    {
      level: 'debug',
      payload: ['there'],
    },
  ]);

  sinon.restore();
});

test('logs are concatenated from previous messages', async t => {
  mockLogger();

  const logMiddleware = logMiddlewareFactory({
    serviceName: 'service1',
    topic: 'my-topic',
  });
  const {log} = logMiddleware(
    {
      correlationId: 'xxx',
      body: {userId: 'yyy', logs: [{level: 'info', payload: ['wow']}]},
    },
    {},
    {},
  );

  log.debug('hello');
  log.debug('there');

  const logs = log.getLogs();
  t.deepEqual(logs, [
    {
      level: 'info',
      payload: ['wow'],
    },
    {
      level: 'debug',
      payload: ['hello'],
    },
    {
      level: 'debug',
      payload: ['there'],
    },
  ]);

  sinon.restore();
});
