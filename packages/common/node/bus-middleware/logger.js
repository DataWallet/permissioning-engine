import debugConfig from 'debug';

export default function logger({topic, serviceName}) {
  const log = debugConfig(`${serviceName}:bus-middleware`);
  // eslint-disable-next-line no-unused-vars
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
        console.log('calling with', args);
        handles[key].call(args);
      };
      acc[key] = wrapped;
      return acc;
    }, {});

    return Promise.resolve([message, wrappedHandles]);
  };
}
