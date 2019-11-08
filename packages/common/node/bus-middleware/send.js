import {send} from '@datawallet/bus-stop/lib/index';

/**
 * A helper function so we don't have to pass logs everytime
 * we want to send messages to the bus
 */
export default function sendMiddlewareFactory(
  unused1,
  unused2,
  prevMiddlewares,
) {
  const {log} = prevMiddlewares;

  const wrappedSend = args => {
    const {body} = args;
    body.logs = log.getLogs();
    return send({
      ...args,
      body,
    });
  };

  return {
    ...prevMiddlewares,
    send: wrappedSend,
  };
}
