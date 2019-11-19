import dotenv from 'dotenv';
import winston from 'winston';
import {Loggly, flushLogsAndExit} from 'winston-loggly-bulk';
import {
  releaseStage,
  isDev,
  isTest,
  isCI,
} from '@datawallet/constants/environment';

dotenv.config();

const USE_LOGGLY = !isDev && !isTest && !isCI;

if (USE_LOGGLY) {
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
      metadata: {correlationId, serviceName, stack, topic, userId},
    }) => {
      const stackStr = stack ? `\n${stack}` : '';
      return `${timestamp} [${serviceName}] [${topic}] [${correlationId}] [${userId}] ${level}: ${message}${stackStr}`;
    },
  ),
);

const transports = [
  new winston.transports.Console(),
  USE_LOGGLY
    ? new Loggly({
        token: process.env.LOGGLY_TOKEN,
        subdomain: process.env.LOGGLY_SUBDOMAIN,
        tags: ['Winston-NodeJS', releaseStage, GROUP_TAG],
        json: true,
      })
    : null,
].filter(Boolean);

const defaultLogger = winston.createLogger({
  level:
    process.env.LOG_LEVEL || releaseStage === 'development' ? 'debug' : 'info',
  format: format.combine(
    format.splat(),
    format.metadata(),
    format.timestamp(),
    format.errors({stack: true}),
    USE_LOGGLY ? format.json() : cliFormatter,
  ),
  defaultMeta: {
    releaseStage,
  },
  transports,
});

const busLoggingMiddlewareFactory = ({serviceName, topic}) => {
  return function busLoggingMiddleware(
    {correlationId, body: {userId, logs = []}},
    delivery = {},
    prevMiddlewares = {},
  ) {
    const log = defaultLogger.child({
      correlationId,
      serviceName,
      topic,
      userId,
    });

    // wrap log object and intercept logs
    const methodsToWrap = ['error', 'warn', 'debug', 'info'];
    methodsToWrap.forEach(method => {
      const oldFn = log[method].bind(log);
      // eslint-disable-next-line no-param-reassign
      log[method] = (...args) => {
        logs.push({
          level: method,
          payload: args,
          ts: new Date().toISOString(),
          serviceName,
        });
        oldFn(...args);
      };
    });

    log.getLogs = () => logs;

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
