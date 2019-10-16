import debugConfig from 'debug';

export default function logger({topic, serviceName}) {
  const log = debugConfig(`${serviceName}:bus-middleware`);
  return function(message, handles) {
    const {userId, correlationId} = message.body;
    const start = Date.now();
    const onFinished = str => {
      log(
        `${Date.now() -
          start}ms - ${topic} [${correlationId}] | [${userId}] - ${str}`,
      );
    };

    const wrappedHandles = Object.keys(handles).reduce((acc, key) => {
      const wrapped = (...args) => {
        onFinished(key);
        handles[key].call(args);
      };
      acc[key] = wrapped;
      return acc;
    }, {});

    return Promise.resolve([message, wrappedHandles]);
  };
}
