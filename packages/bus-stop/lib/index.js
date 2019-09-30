import container from 'rhea';

const {ReceiverEvents, SenderEvents, ConnectionEvents} = container;

export const TOPICS = {
  ECHO: 'ECHO',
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

export default class QueueConnection {
  container = null;

  connection = null;

  config = null;

  handlers = null;

  receivers = {};

  /**
   * The queue connection class encompasses logic for registering handlers as well
   * as sending messages to the bus.
   *
   * @typedef {(message: any, ack: () => void) => Promise<void>} MessageHandler invoked with
   * the message content as well as a function to register receipt of the message
   *
   * @param {string} serviceName the name of the service you want to register
   * @param {{[x: string]: any}} config the AMQP (rhea) configuration
   * @param {{[x: string]: MessageHandler}} handlers the message handlers
   */
  constructor(serviceName, config, handlers = {}) {
    this.serviceName = serviceName;
    this.config = config;
    this.handlers = handlers;
    this.container = container.create_container();
  }

  registerHandler(topic, handler) {
    validateTopic(topic);

    return new Promise(resolve => {
      const receiver = this.connection.open_receiver({
        name: 'name',
        source: {
          address: `queue://Consumer.${this.serviceName}.VirtualTopic.${topic}`,
          durable: 2,
          expiry_policy: 'never',
        },
        autoaccept: false,
        target: {
          address: `receiver-${this.serviceName}-${Math.random()
            .toString()
            .substring(2)}-link`,
        },
      });
      receiver.on(ReceiverEvents.receiverOpen, () => {
        receiver.on('message', ({message, delivery}) =>
          handler(message.body, delivery.accept.bind(delivery)),
        );
        this.receivers[topic] = receiver;
        resolve();
      });
    });
  }

  /**
   *
   * @param {String} topic the topic to broadcast a message on
   * @param {any} data the message to send
   */
  send(topic, data) {
    validateTopic(topic);

    if (this.connection.is_closed()) {
      return Promise.reject(
        new Error(
          'Connection not open. Likely close() has been called or it was never opened.',
        ),
      );
    }

    return new Promise(resolve => {
      const sender = this.connection.open_sender(
        `topic://VirtualTopic.${topic}`,
        {
          durable: true,
        },
      );
      sender.on('sendable', () => {
        sender.send({body: data});
        sender.close();
        sender.on(SenderEvents.senderClose, resolve);
      });
    });
  }

  /**
   * Connects the client to the message bus
   *
   * @returns {Promise<QueueConnection>}
   */
  async connect() {
    if (this.connection) {
      throw new Error(
        'Illegal operation. Only allow connecting and registering handlers once',
      );
    }

    this.connection = this.container.connect(this.config);
    await new Promise(resolve =>
      this.connection.on(ConnectionEvents.connectionOpen, resolve),
    );

    await Promise.all(
      Object.keys(this.handlers).map(queue =>
        this.registerHandler(queue, this.handlers[queue]),
      ),
    );

    return this;
  }

  /**
   * Closes the message bus connection
   *
   * @returns {Promise<void>}
   */
  async close() {
    await Promise.all(
      Object.keys(this.receivers).map(queue => {
        return new Promise(resolve => {
          this.receivers[queue].on(ReceiverEvents.receiverClose, resolve);
          this.receivers[queue].detach();
        });
      }),
    );
    await new Promise(resolve => {
      this.connection.on(ConnectionEvents.connectionClose, resolve);
      this.connection.close();
    });
  }
}
