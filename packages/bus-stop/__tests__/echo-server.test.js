import test from 'ava';

import {receiver, send, getConnection} from '../lib/index';

const sleep = (n = 1) => new Promise(resolve => setTimeout(resolve, n * 1000));

test('basic communication between nodes', async t => {
  const topic = 'basic';

  let received = false;
  const receiverConnection = await getConnection();
  await receiver({
    serviceName: 'receiver-one',
    handlers: {
      [topic]: (message, {accept}) => {
        received = true;
        accept();
      },
    },
    connection: receiverConnection,
  });

  const senderConnection = await getConnection();
  await send({topic, data: 'test', connection: senderConnection});
  t.is(received, true);
});

test('multiple services receiving on the same topic', async t => {
  const topic = 'multi-service';

  let clientOneReceived = false;
  let clientTwoReceived = false;
  let totalMessages = 0;

  const serviceOneConnection = await getConnection();
  await receiver({
    serviceName: 'service-one',
    handlers: {
      [topic]: (message, {accept}) => {
        clientOneReceived = true;
        totalMessages++;
        accept();
      },
    },
    connection: serviceOneConnection,
  });

  const serviceTwoConnection = await getConnection();
  await receiver({
    serviceName: 'service-two',
    handlers: {
      [topic]: (message, {accept}) => {
        clientTwoReceived = true;
        totalMessages++;
        accept();
      },
    },
    connection: serviceTwoConnection,
  });

  const senderConnection = await getConnection();
  await send({topic, data: 'test', connection: senderConnection});

  t.is(clientOneReceived, true);
  t.is(clientTwoReceived, true);
  t.is(totalMessages, 2);
});

// todo: this test is flaky
test('messages being load balanced between multiple instances of the same service', async t => {
  const topic = 'multi-service-load-balanced';

  let clientOneReceives = 0;
  let clientTwoReceives = 0;
  const receiverOneConnection = await getConnection();
  await receiver({
    serviceName: 'service-one',
    handlers: {
      [topic]: (message, {accept}) => {
        clientOneReceives++;
        accept();
      },
    },
    connection: receiverOneConnection,
  });

  const receiverTwoConnection = await getConnection();
  await receiver({
    serviceName: 'service-one',
    handlers: {
      [topic]: (message, {accept}) => {
        clientTwoReceives++;
        accept();
      },
    },
    connection: receiverTwoConnection,
  });

  const senderConnection = await getConnection();

  await send({topic, data: 'test', connection: senderConnection});
  t.is(clientOneReceives, 1);
  t.is(clientTwoReceives, 0);

  await send({topic, data: 'test', connection: senderConnection});
  t.is(clientOneReceives, 1);
  t.is(clientTwoReceives, 1);
});

test('when a consumer comes _back_ online it picks up un acknowledged messages', async t => {
  const topic = 'offline';

  let receiveCount = 0;
  const receiverConnection = await getConnection();
  const closeReceiver = await receiver({
    serviceName: 'offline-consumer',
    handlers: {
      [topic]: (message, {accept}) => {
        receiveCount++;
      },
    },
    connection: receiverConnection,
  });

  const senderConnection = await getConnection();
  await send({topic, data: 'test', connection: senderConnection});

  t.is(receiveCount, 1);
  await closeReceiver();

  await send({topic, data: 'test', connection: senderConnection});

  const newReceiverConnection = await getConnection();
  await receiver({
    serviceName: 'offline-consumer',
    handlers: {
      [topic]: (message, {accept}) => {
        receiveCount++;
        accept();
      },
    },
    connection: newReceiverConnection,
  });
  await sleep(2);
  t.is(receiveCount, 3);
});
