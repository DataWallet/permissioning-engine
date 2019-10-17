export default function logger({topic}) {
  return (message, handles) => {
    const {userId, correlationId} = message.body;
    const start = Date.now();

    const onFinished = str => {
      process.stdout.write(
        `[${userId}] :: [${correlationId ||
          'local'}] | ${topic} - ${str} ${Date.now() - start} ms\n`,
      );
    };

    const wrappedHandles = Object.keys(handles).reduce(
      (acc, key) => ({
        ...acc,
        [key]: (...args) => {
          onFinished(key);
          handles[key].call(args);
        },
      }),
      {},
    );

    return Promise.resolve([message, wrappedHandles]);
  };
}
