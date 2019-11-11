import Container from 'rhea';
import debug from 'debug';

import {isLive, isDev} from '@datawallet/constants/environment';

import defaultConfig from './config';
import TOPICS from './topics';

const log = debug('bus-stop');

const {ReceiverEvents, SenderEvents, ConnectionEvents} = Container;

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
      `Invalid topic specified "${topic}". No one is broadcasting or listening on this topic.`,
    );
  }
}

let debugMap;
function trimBody(body, topic) {
  const originalKeys = Object.keys(body);
  const trimmedKeys = originalKeys.filter(key => body[key] !== undefined);

  if (originalKeys.length === trimmedKeys.length) {
    return body;
  }

  const trimmedBody = trimmedKeys.reduce((acc, key) => {
    acc[key] = body[key];
    return acc;
  }, {});

  if (isDev) {
    debugMap = debugMap || new Set();
    if (!debugMap.has(topic)) {
      debugMap.add(topic);
      log(`Trimmed body for topic=${topic}`, {body, trimmedBody});
    }
  }

  return trimmedBody;
}

let globalConnection = null;
let isConnectedLive = false; // safety check for isLive env

/**
 * @param {Container.ConnectionDetails} config
 *
 * @returns {Promise<Container.Connection>}
 */
export async function getConnection(config = defaultConfig) {
  if (isLive) {
    if (isConnectedLive) {
      return Promise.reject(
        new Error(
          'Illegal operation. Only allow one connection in a live environment.',
        ),
      );
    }
    isConnectedLive = true;
  }
  const container = Container.create_container();
  const connection = container.create_connection(config);

  return new Promise((resolve, reject) => {
    connection.on(ConnectionEvents.connectionOpen, () => resolve(connection));
    connection.on(ConnectionEvents.connectionError, e => reject(e));
    connection.connect();
  });
}

/**
 * @typedef {{
 *  body: any
 *  correlationId: string
 * }} BusMessage
 *
 * @typedef {(message: BusMessage, deliveryOptions: Container.Delivery, previousMiddlewareReturnValue: any) => Promise<any>} MessageHandler invoked with
 * the message content as well as a function to register receipt of the message
 *
 * @param {object} options the options object we use to configure the receiver
 * @param {string}                        options.serviceName the name of the service you want to register
 * @param {{[x in TOPICS]: MessageHandler}} options.handlers the message handlers
 * @param {Container.ConnectionDetails=}   options.config the optional AMQP (rhea) configuration
 * @param {Container.Connection=}          options.connection the optional connection object to use to send
 */
export async function receiver({
  serviceName,
  config = defaultConfig,
  handlers,
  connection = globalConnection,
}) {
  if (!connection) {
    globalConnection = await getConnection(config);
    connection = globalConnection; // eslint-disable-line no-param-reassign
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
          handler(
            {
              body: message.body,
              correlationId: message.correlation_id,
            },
            {
              accept: delivery.accept.bind(delivery),
              release: delivery.release.bind(delivery),
              reject: error => {
                // TODO: refactor me maybe
                delivery.accept();
                log(
                  `unhandled error while receiving message`,
                  JSON.stringify({error, message}),
                );
              },
              update: delivery.update.bind(delivery),
              modified: delivery.modified.bind(delivery),
            },
          ),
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
 * @param {string}                       options.topic the topic to broadcast a message on
 * @param {any}                          options.body the message to send
 * @param {string[]}                     options.logs the logs to attach to the message body
 * @param {string}                       options.correlationId the correlation id to send with the message
 * @param {Container.ConnectionDetails=} options.config the optional AMQP (rhea) configuration
 * @param {Container.Connection=}        options.connection the optional connection object to use to send
 */
export async function send({
  topic,
  body,
  correlationId,
  config = defaultConfig,
  connection = globalConnection,
}) {
  if (!connection) {
    globalConnection = await getConnection(config);
    connection = globalConnection; // eslint-disable-line no-param-reassign
  }

  return new Promise(resolve => {
    const sender = connection.open_sender({
      target: {
        address: `topic://VirtualTopic.${topic}`,
        durable: 2,
      },
    });

    sender.on('sendable', () => {
      sender.send({body: trimBody(body, topic), correlation_id: correlationId});
      sender.close();
      sender.on(SenderEvents.senderClose, resolve);
    });
  });
}
