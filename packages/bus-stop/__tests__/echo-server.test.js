import test from 'ava';

import {connect, send, QUEUES} from '../lib/index';

let receivedMessage = false;

test.before(async () => {
  await connect(
    {
      host: 'localhost',
      port: 5672,
      username: 'admin',
      password: 'admin',
    },
    [
      {
        queue: QUEUES.ECHO,
        handler: _ => {
          receivedMessage = true;
        },
      },
    ],
  );
});

test('basic communication between nodes', async t => {
  await send(QUEUES.ECHO, 'yellow');
  t.is(receivedMessage, true);
});

test('trying to call connect twice throws', async t =>
  t.throwsAsync(
    () => connect(),
    'illegal operation. Only allow connecting and registering handlers once',
  ));
