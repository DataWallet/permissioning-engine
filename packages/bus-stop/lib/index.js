import container from 'rhea';

const {ReceiverEvents, SenderEvents, ConnectionEvents} = container;

export const QUEUES = {
  // testing
  ECHO: 'ECHO',
  // end testing
};

export default class QueueConnection {
  container = null;

  connection = null;

  config = null;

  handlers = null;

  receivers = {};

  constructor(config, handlers = {}) {
    this.config = config;
    this.handlers = handlers;
    this.container = container.create_container();
  }

  registerHandler(queue, handler) {
    if (!QUEUES[queue]) {
      return Promise.reject(
        new Error(
          'Invalid queue specified. No one is broadcasting on this queue.',
        ),
      );
    }

    return new Promise(resolve => {
      const receiver = this.connection.open_receiver(queue, {
        autoaccept: false,
      });
      receiver.on(ReceiverEvents.receiverOpen, () => {
        receiver.on('message', ({message, delivery}) =>
          handler(message.body, delivery.accept.bind(delivery)),
        );
        this.receivers[queue] = receiver;
        resolve();
      });
    });
  }

  send(queue, data) {
    if (!QUEUES[queue]) {
      return Promise.reject(
        new Error(
          'Invalid queue specified. No one is listening on this queue.',
        ),
      );
    }

    if (this.connection.is_closed()) {
      return Promise.reject(
        new Error(
          'Connection not open. Likely close() has been called or it was never opened.',
        ),
      );
    }

    return new Promise(resolve => {
      const sender = this.connection.open_sender(queue);
      sender.on('sendable', () => {
        sender.send({body: data});
        sender.close();
        sender.on(SenderEvents.senderClose, resolve);
      });
    });
  }

  async connect() {
    if (this.connection) {
      throw new Error(
        'illegal operation. Only allow connecting and registering handlers once',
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
  }

  async close() {
    await Promise.all(
      Object.keys(this.receivers).map(queue => {
        return new Promise(resolve => {
          this.receivers[queue].on(ReceiverEvents.receiverClose, resolve);
          this.receivers[queue].close();
        });
      }),
    );
    await new Promise(resolve => {
      this.connection.on(ConnectionEvents.connectionClose, resolve);
      this.connection.close();
    });
  }
}
