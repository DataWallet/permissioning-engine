import test from 'ava';

import Receiver, {getSender, getConnection} from '../lib/index';

const queueConfig = {
  host: 'localhost',
  port: 5672,
  username: 'admin',
  password: 'admin',
};

const sleep = (n = 1) => new Promise(resolve => setTimeout(resolve, n * 1000));

test.only('basic communication between nodes', async t => {
  const TOPIC = 'basic';

  let received = false
  const receiverConnection = await getConnection(queueConfig)
  const receiver = await Receiver('receiver-one', queueConfig, {
    [TOPIC]: (message, ack) => {
      received = true;
      ack();
    }
  }, receiverConnection);

  const senderConnection = await getConnection(queueConfig)
  const send = await getSender(null, senderConnection)
  await send(TOPIC, 'test').catch(e => console.log(e));
  t.is(received, true);
});

// test('multiple services receiving on the same topic', async t => {
//   const TOPIC = 'multi-service';

//   const sender = new QueueClient('sender', queueConfig);
//   await sender.connect();

//   let clientOneReceived = false;
//   let clientTwoReceived = false;
//   let totalMessages = 0;
//   await new QueueClient('service-one', queueConfig, {
//     [TOPIC]: (message, ack) => {1
//       clientOneReceived = true;
//       totalMessages++;
//       ack();
//     },
//   }).connect();
//   await new QueueClient('service-two', queueConfig, {
//     [TOPIC]: (message, ack) => {
//       clientTwoReceived = true;
//       totalMessages++;
//       ack();
//     },
//   }).connect();

//   await sender.send(TOPIC, 'test');

//   t.is(clientOneReceived, true);
//   t.is(clientTwoReceived, true);
//   t.is(totalMessages, 2);
// });

// test('messages being load balanced between multiple instances of the same service', async t => {
//   const TOPIC = 'multi-service-load-balanced';

//   const sender = new QueueClient('sender', queueConfig);
//   await sender.connect();

//   let clientOneReceives = 0;
//   let clientTwoReceives = 0;
//   await new QueueClient('service-one', queueConfig, {
//     [TOPIC]: (message, ack) => {
//       clientOneReceives++;
//       ack();
//     },
//   }).connect();
//   await new QueueClient('service-one', queueConfig, {
//     [TOPIC]: (message, ack) => {
//       clientTwoReceives++;
//       ack();
//     },
//   }).connect();

//   await sender.send(TOPIC, 'test');
//   t.is(clientOneReceives, 1);
//   t.is(clientTwoReceives, 0);

//   await sender.send(TOPIC, 'test');

//   t.is(clientOneReceives, 1);
//   t.is(clientTwoReceives, 1);
// });

// test('when a consumer comes _back_ online it picks up un acknowledged messages', async t => {
//   const TOPIC = 'offline';

//   const sender = new QueueClient('sender', queueConfig);
//   await sender.connect();

//   let receiveCount = 0;
//   const consumer = await new QueueClient('offline-consumer', queueConfig, {
//     [TOPIC]: (message, ack) => {
//       receiveCount++;
//     },
//   }).connect();

//   await sender.send(TOPIC, 'test1');

//   t.is(receiveCount, 1);
//   await consumer.close();

//   await sender.send(TOPIC, 'test2');

//   new QueueClient('offline-consumer', queueConfig, {
//     [TOPIC]: (message, ack) => {
//       receiveCount++;
//       ack();
//     },
//   }).connect();
//   await sleep();
//   t.is(receiveCount, 3);
// });
