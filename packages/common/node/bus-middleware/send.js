import {send} from '@datawallet/bus-stop/lib/index';

/**
 * A helper function so we don't have to pass logs everytime
 * we want to send messages to the bus
 */
export default function sendMiddlewareFactory(
  {correlationId},
  unused2,
  prevMiddlewares,
) {
  const {log} = prevMiddlewares;

  const wrappedSend = message => {
    const {body} = message;
    body.logs = log.getLogs();
    return send({
      ...message,
      correlationId,
      body,
    });
  };

  return {
    ...prevMiddlewares,
    send: wrappedSend,
  };
}
