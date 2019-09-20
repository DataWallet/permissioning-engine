import test from 'ava';

import QueueClient, {QUEUES} from '../lib/index';

const queueConfig = {
  host: 'localhost',
  port: 5672,
  username: 'admin',
  password: 'admin',
};

const oneSecond = () => new Promise(resolve => setTimeout(resolve, 1000));

// these tests are marked as serial because we have limited testing topics
// and they will interfere with eachother otherwise

test.serial('basic communication between nodes', async t => {
  const sender = new QueueClient(queueConfig);
  await sender.connect();

  let received = false;
  await new QueueClient(queueConfig, {
    [QUEUES.ECHO]: (message, ack) => {
      received = true;
      ack();
    },
  }).connect();

  await sender.send(QUEUES.ECHO, 'test');
  t.is(received, true);
});

test.serial('multiple clients receiving on the same queue', async t => {
  const sender = new QueueClient(queueConfig);
  await sender.connect();

  let clientOneReceived = false;
  let clientTwoReceived = false;
  await new QueueClient(queueConfig, {
    [QUEUES.ECHO]: (message, ack) => {
      clientOneReceived = true;
      ack();
    },
  }).connect();
  await new QueueClient(queueConfig, {
    [QUEUES.ECHO]: (message, ack) => {
      clientOneReceived = true;
      ack();
    },
  }).connect();
  await oneSecond();

  await sender.send(QUEUES.ECHO, 'test');
  await oneSecond();

  t.is(clientOneReceived, true);
  t.is(clientTwoReceived, true);
});

test.serial('trying to call connect twice throws', async t => {
  const client = new QueueClient(queueConfig);
  await client.connect();
  await t.throwsAsync(
    () => client.connect(),
    'illegal operation. Only allow connecting and registering handlers once',
  );
});

test.serial(
  'messages that are not acknowledged by one client are picked up by another',
  async t => {
    let messageReceivedCount = 0;
    const sender = new QueueClient(queueConfig);
    const receiver1 = new QueueClient(queueConfig, {
      [QUEUES.ECHO]: () => messageReceivedCount++,
    });

    await sender.connect();
    await receiver1.connect();

    await sender.send(QUEUES.ECHO, 'test');
    t.is(messageReceivedCount, 1);

    await receiver1.close();

    await sender.send(QUEUES.ECHO, 'test');
    t.is(messageReceivedCount, 1);

    const receiver2 = new QueueClient(queueConfig, {
      [QUEUES.ECHO]: () => messageReceivedCount++,
    });
    await receiver2.connect();
    await new Promise(resolve => setTimeout(resolve, 1000));
    t.is(messageReceivedCount, 2);
  },
);
