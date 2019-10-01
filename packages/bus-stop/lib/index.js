import Container from 'rhea';

const {ReceiverEvents, SenderEvents, ConnectionEvents} = Container;

export const TOPICS = {
  ECHO: 'whatever',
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

export async function getConnection(config) {
  console.log('getConnection', config)
  const container = Container.create_container();
  const connection = container.connect(config);
  await new Promise(resolve => {
    connection.on(ConnectionEvents.connectionError, e => console.log(e.error.message))
    connection.on(ConnectionEvents.connectionOpen, resolve)
  });
  return connection
}

let globalConnection = null;

/**
 * The queue connection class encompasses logic for registering handlers as well
 * as sending messages to the bus.
 *
 * @typedef {(message: any, ack: () => void) => void} MessageHandler invoked with
 * the message content as well as a function to register receipt of the message
 *
 * @param {string} serviceName the name of the service you want to register
 * @param {{[x: string]: any}} config the AMQP (rhea) configuration
 * @param {{[x: string]: MessageHandler}} handlers the message handlers
 */
export default async function Receiver(serviceName, config, handlers, connection = null) {
  if (!connection && !globalConnection) {
    globalConnection = await getConnection(config)
    connection = globalConnection
  }

  const receivers = {}
  async function registerHandler(topic, handler) {
    validateTopic(topic);

    return new Promise(resolve => {
      console.log('opening receiver', `queue://Consumer.${serviceName}.VirtualTopic.${topic}`)
      const receiver = connection.open_receiver({
        source: {
          address: `queue://Consumer.${serviceName}.VirtualTopic.${topic}`,
          durable: 2,
          expiry_policy: 'never',
        },
        autoaccept: false,
      });
      receiver.on(ReceiverEvents.receiverOpen, () => {
        receiver.on('message', ({message, delivery}) =>
          handler(message.body, delivery.accept.bind(delivery)),
        );
        receiver.on('error', e => console.log(e))
        receivers[topic] = receiver;
        resolve(receiver);
      });
    });
  }
  await Promise.all(
    Object.keys(handlers).map(queue =>
      registerHandler(queue, handlers[queue]),
    ),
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
  }
}

export async function getSender(config, connection = null) {
  if (!connection && !globalConnection) {
    globalConnection = await getConnection(config)
    connection = globalConnection
  }

  /**
   *
   * @param {String} topic the topic to broadcast a message on
   * @param {any} data the message to send
   */
  return async function send(topic, data) {
    return new Promise(resolve => {
      console.log('send', `topic://VirtualTopic.${topic}`)
      const sender = connection.open_sender(
        `topic://VirtualTopic.${topic}`,
        {
          durable: true,
        },
      );
      sender.on('sendable', () => {
        console.log('sendable')
        sender.send({body: data});
        sender.close();
        sender.on(SenderEvents.senderClose, resolve);
      });
    });
  }
}
