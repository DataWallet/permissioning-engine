import test from 'ava';
import sinon from 'sinon';
import * as winston from 'winston';
import omit from 'lodash/omit';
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

const serviceName = 'service1';

test('logger keeps track of logs and they are returned by getLogs', async t => {
  mockLogger();

  const logMiddleware = logMiddlewareFactory({
    serviceName,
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

  const logs = log.getLogs().map(l => omit(l, 'ts'));
  t.deepEqual(logs, [
    {
      serviceName,
      level: 'debug',
      payload: ['hello'],
    },
    {
      serviceName,
      level: 'debug',
      payload: ['there'],
    },
  ]);

  sinon.restore();
});

test('logs are concatenated from previous messages', async t => {
  mockLogger();

  const logMiddleware = logMiddlewareFactory({
    serviceName,
    topic: 'my-topic',
  });
  const {log} = logMiddleware(
    {
      correlationId: 'xxx',
      body: {
        userId: 'yyy',
        logs: [{serviceName: 'other-service', level: 'info', payload: ['wow']}],
      },
    },
    {},
    {},
  );

  log.debug('hello');
  log.debug('there');

  const logs = log.getLogs().map(l => omit(l, 'ts'));
  t.deepEqual(logs, [
    {
      serviceName: 'other-service',
      level: 'info',
      payload: ['wow'],
    },
    {
      serviceName,
      level: 'debug',
      payload: ['hello'],
    },
    {
      serviceName,
      level: 'debug',
      payload: ['there'],
    },
  ]);

  sinon.restore();
});
