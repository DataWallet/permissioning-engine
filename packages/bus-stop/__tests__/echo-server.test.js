import test from 'ava';

import QueueClient from '../lib/index';

const queueConfig = {
  host: 'localhost',
  port: 5672,
  username: 'admin',
  password: 'admin',
};

const sleep = (n = 1) => new Promise(resolve => setTimeout(resolve, n * 1000));

// these tests are marked as serial because we have limited testing topics
// and they will interfere with eachother otherwise

test.serial('trying to call connect twice throws', async t => {
  const client = new QueueClient(queueConfig);
  await client.connect();
  await t.throwsAsync(
    () => client.connect(),
    'illegal operation. Only allow connecting and registering handlers once',
  );
});

test.serial('basic communication between nodes', async t => {
  const TOPIC = 'topic://basic';

  const sender = new QueueClient(queueConfig);
  await sender.connect();

  let received = false;
  await new QueueClient(queueConfig, {
    [TOPIC]: (message, ack) => {
      received = true;
      ack();
    },
  }).connect();

  await sender.send(TOPIC, 'test');
  t.is(received, true);
});

test.serial('multiple clients receiving on the same topic', async t => {
  const TOPIC = 'topic://multi-client';

  const sender = new QueueClient(queueConfig);
  await sender.connect();

  let clientOneReceived = false;
  let clientTwoReceived = false;
  await new QueueClient(queueConfig, {
    [TOPIC]: (message, ack) => {
      clientOneReceived = true;
      ack();
    },
  }).connect();
  await new QueueClient(queueConfig, {
    [TOPIC]: (message, ack) => {
      clientTwoReceived = true;
      ack();
    },
  }).connect();

  await sender.send(TOPIC, 'test');
  await sleep();

  t.is(clientOneReceived, true);
  t.is(clientTwoReceived, true);
});

test.serial(
  'when a consumer comes _back_ online it picks up old messages',
  async t => {
    const TOPIC = 'topic://offline_online_msg';

    const sender = new QueueClient(queueConfig);
    await sender.connect();

    let receiveCount = 0;
    let consumer = await new QueueClient(
      {...queueConfig, container_id: 'steve'},
      {
        [TOPIC]: (message, ack) => {
          receiveCount++;
          ack();
        },
      },
    ).connect();

    await sender.send(TOPIC, 'test1');
    await sleep();
    t.is(receiveCount, 1);
    await consumer.close();

    await sender.send(TOPIC, 'test2');
    await sender.send(TOPIC, 'test3');
    await sleep();

    consumer = await new QueueClient(
      {...queueConfig, container_id: 'steve'},
      {
        [TOPIC]: (message, ack) => {
          receiveCount++;
          ack();
        },
      },
    ).connect();
    await sleep(2);
    t.is(receiveCount, 3);
  },
);
