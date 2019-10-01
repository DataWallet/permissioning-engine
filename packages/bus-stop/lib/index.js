import Container from 'rhea';

import {isLive} from '@datawallet/constants/environment';

import defaultConfig from './config';

const {ReceiverEvents, SenderEvents, ConnectionEvents} = Container;

export const TOPICS = {
  ECHO: 'echo',
};
const reverseTopics = Object.keys(TOPICS).reduce((acc, k) => {
  acc[TOPICS[k]] = k;
  return acc;
}, {});
function validateTopic(topic) {
  if (process.env.TEST) {
    return;
  }

  if (!reverseTopics[topic]) {
    throw new Error(
      'Invalid queue specified. No one is broadcasting or listening on this topic.',
    );
  }
}

let globalConnection = null;
let isConnectedLive = false; // safety check for isLive env

/**
 * @param {Container.ConnectionDetails} config
 *
 * @returns {Promise<Container.Connection>}
 */
export async function getConnection(config = defaultConfig) {
  if (isLive && isConnectedLive) {
    return Promise.reject(
      new Error(
        'Illegal operation. Only allow one connection in a live environment.',
      ),
    );
  }
  const container = Container.create_container();
  const connection = container.connect(config);
  await new Promise((resolve, reject) => {
    connection.on(ConnectionEvents.connectionError, e => reject(e.error));
    connection.on(ConnectionEvents.connectionOpen, resolve);
  });
  isConnectedLive = true;
  return connection;
}

/**
 * The queue connection class encompasses logic for registering handlers as well
 * as sending messages to the bus.
 *
 * @typedef {(message: any, deliveryOptions: Container.Delivery) => void} MessageHandler invoked with
 * the message content as well as a function to register receipt of the message
 *
 * @param {object} options the options object we use to configure the receiver
 * @param {string}                        options.serviceName the name of the service you want to register
 * @param {{[x: string]: MessageHandler}} options.handlers the message handlers
 * @param {Container.ConnectionDetails}   options.config the optional AMQP (rhea) configuration
 * @param {Container.Connection}          options.connection the optional connection object to use to send
 */
export async function receiver({
  serviceName,
  config = defaultConfig,
  handlers,
  connection = globalConnection,
}) {
  if (!connection) {
    globalConnection = await getConnection(config);
  }

  const receivers = {};
  async function registerHandler(topic, handler) {
    validateTopic(topic);

    return new Promise(resolve => {
      const recv = connection.open_receiver({
        source: {
          address: `queue://Consumer.${serviceName}.VirtualTopic.${topic}`,
          durable: 2,
          expiry_policy: 'never',
        },
        autoaccept: false,
      });
      recv.on(ReceiverEvents.receiverOpen, () => {
        recv.on('message', ({message, delivery}) =>
          handler(message, {
            accept: delivery.accept.bind(delivery),
            release: delivery.release.bind(delivery),
            reject: delivery.reject.bind(delivery),
            update: delivery.update.bind(delivery),
            modified: delivery.modified.bind(delivery),
          }),
        );
        receivers[topic] = recv;
        resolve(recv);
      });
    });
  }
  await Promise.all(
    Object.keys(handlers).map(queue => registerHandler(queue, handlers[queue])),
  );

  return async function close() {
    await Promise.all(
      Object.keys(receivers).map(queue => {
        return new Promise(resolve => {
          receivers[queue].on(ReceiverEvents.receiverClose, resolve);
          receivers[queue].detach();
        });
      }),
    );
    await new Promise(resolve => {
      connection.on(ConnectionEvents.connectionClose, resolve);
      connection.close();
    });
  };
}

/**
 * @param {object} options the options object we use to configure our connection
 * @param {string}               options.topic the topic to broadcast a message on
 * @param {any}                  options.data the message to send
 * @param {{[x: string]: any}}   options.config the optional AMQP (rhea) configuration
 * @param {Container.Connection} options.connection the optional connection object to use to send
 */
export async function send({
  topic,
  data,
  config = defaultConfig,
  connection = globalConnection,
}) {
  if (!connection) {
    globalConnection = await getConnection(config);
  }

  return new Promise(resolve => {
    const sender = connection.open_sender(`topic://VirtualTopic.${topic}`, {
      durable: true,
    });
    sender.on('sendable', () => {
      sender.send({body: data});
      sender.close();
      sender.on(SenderEvents.senderClose, resolve);
    });
  });
}
