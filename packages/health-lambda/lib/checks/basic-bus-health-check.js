import {send, receiver, TOPICS, getConnection} from '@datawallet/bus-stop';

const connectionPromise = getConnection();

export default async function basicBusHealthCheck() {
  const duration = 5000;
  const errors = [];
  const timeout = setTimeout(
    () => errors.push(`bus health check timed out after ${duration}ms`),
    duration,
  );

  const expectedMessage = JSON.stringify({
    message: 'health-check',
    ts: Date.now(),
  });

  const connection = await connectionPromise;

  const closerReceiver = await receiver({
    serviceName: 'health-service',
    handlers: {
      [TOPICS.HEALTH_CHECK]: (message, {accept}) => {
        if (message.body !== expectedMessage) {
          errors.push(
            'bus health check received incorrect message, something is out of sync',
          );
        }
        clearTimeout(timeout);
        accept();
      },
    },
    connection,
  });
  await send({topic: TOPICS.HEALTH_CHECK, body: expectedMessage, connection});
  await new Promise(resolve => setTimeout(resolve, duration * 2));
  await closerReceiver();
  return errors;
}
