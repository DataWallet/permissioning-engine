import {send, receiver, TOPICS} from '@datawallet/bus-stop';

export default async function basicBusHealthCheck() {
  const duration = 5000;
  const errors = [];
  const timeout = setTimeout(
    () =>
      errors.push({message: `bus health check timed out after ${duration}ms`}),
    duration,
  );

  const expectedMessage = JSON.stringify({
    message: 'health-check',
    ts: Date.now(),
  });

  const closerReceiver = await receiver({
    serviceName: 'health-service',
    handlers: {
      [TOPICS.HEALTH_CHECK]: (message, {accept}) => {
        if (message.body !== expectedMessage) {
          errors.push({
            message:
              'bus health check received incorrect message, something is out of sync',
          });
        }
        clearTimeout(timeout);
        accept();
      },
    },
  });
  await send({topic: TOPICS.HEALTH_CHECK, body: expectedMessage});
  await new Promise(resolve => setTimeout(resolve, duration * 2));
  await closerReceiver();
  return errors;
}
