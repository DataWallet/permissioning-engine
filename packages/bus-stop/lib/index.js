import container from 'rhea';

const {ReceiverEvents, SenderEvents} = container;

export const QUEUES = {
  // testing
  ECHO: 'ECHO',
  // end testing
};

let connection = null;
let connected = false;

const receivers = {};
function registerHandler(name, handler) {
  if (!QUEUES[name]) {
    return Promise.reject(
      new Error(
        'Invalid queue specified. No one is broadcasting on this queue.',
      ),
    );
  }

  return new Promise(resolve => {
    const receiver = connection.open_receiver(name);
    receiver.on(ReceiverEvents.receiverOpen, () => {
      receiver.on('message', ({message}) => handler(message));
      receivers[name] = receiver;
      resolve();
    });
  });
}

export function send(queue, data) {
  if (!QUEUES[queue]) {
    return Promise.reject(
      new Error('Invalid queue specified. No one is listening on this queue.'),
    );
  }

  return new Promise(resolve => {
    const sender = connection.open_sender(queue);
    sender.on('sendable', () => {
      sender.send({body: data});
      sender.close();
      sender.on(SenderEvents.senderClose, resolve);
    });
  });
}

export async function connect(config, handlers) {
  if (connected) {
    throw new Error(
      'illegal operation. Only allow connecting and registering handlers once',
    );
  }

  connection = container.connect(config);
  await new Promise(resolve => {
    connection.on('connection_open', () => {
      connected = true;
      resolve();
    });
  });

  await Promise.all(
    handlers.map(({queue, handler}) => registerHandler(queue, handler)),
  );
}
