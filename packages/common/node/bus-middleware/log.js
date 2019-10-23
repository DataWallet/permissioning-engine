import dotenv from 'dotenv';
import winston from 'winston';
import {Loggly, flushLogsAndExit} from 'winston-loggly-bulk';

dotenv.config();

const IS_DEV =
  process.env.NODE_ENV !== 'production' && process.env.NODE_ENV !== 'staging';

if (!IS_DEV) {
  const handler = () => {
    // eslint-disable-next-line no-console
    console.log('SIGINT received, flushing logs and exiting');
    flushLogsAndExit();
  };
  process.on('SIGINT', handler);
  process.on('SIGTERM', handler);
}

const GROUP_TAG = 'permissioning-engine';

const {format} = winston;

const cliFormatter = format.combine(
  format.colorize(),
  format.printf(
    ({
      timestamp,
      level,
      message,
      stack,
      metadata: {correlationId, serviceName, topic, userId},
    }) => {
      const stackStr = stack ? `\n${stack}` : '';
      return `${timestamp} [${serviceName}] [${topic}] [${correlationId}] [${userId}] ${level}: ${message}${stackStr}`;
    },
  ),
);

const transports = [
  IS_DEV
    ? new winston.transports.Console()
    : new Loggly({
        token: process.env.LOGGLY_TOKEN,
        subdomain: process.env.LOGGLY_SUBDOMAIN,
        tags: [
          'Winston-NodeJS',
          process.env.NODE_ENV || 'development',
          GROUP_TAG,
        ],
        json: true,
      }),
];

const defaultLogger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: format.combine(
    format.splat(),
    format.metadata(),
    format.timestamp(),
    format.errors({stack: true}),
    IS_DEV ? cliFormatter : format.json(),
  ),
  defaultMeta: {
    environment: process.env.NODE_ENV || 'development',
  },
  transports,
});

const busLoggingMiddlewareFactory = ({serviceName, topic}) => {
  return (
    {correlationId, body: {userId}},
    delivery = {},
    prevMiddlewares = {},
  ) => {
    const log = defaultLogger.child({
      correlationId,
      serviceName,
      topic,
      userId,
    });
    // eslint-disable-next-line no-restricted-syntax
    for (const key in delivery) {
      if (!Object.prototype.hasOwnProperty.call(delivery, key)) {
        // eslint-disable-next-line no-continue
        continue;
      }
      const oldFn = delivery[key];
      // eslint-disable-next-line no-param-reassign
      delivery[key] = (...args) => {
        log.info(`delivered: ${key}`, {deliveryArguments: args});
        oldFn(...args);
      };
    }
    return {
      ...prevMiddlewares,
      log,
    };
  };
};

export default busLoggingMiddlewareFactory;
