// eslint-disable-next-line import/order
import express from 'express';
import bodyParser from 'body-parser';
import jsonwebtoken from 'jsonwebtoken';
import debug from 'debug';
import cors from 'cors';
import passport from 'passport';

import {isDev} from '@datawallet/constants/environment';
import {receiver, send} from '@datawallet/bus-stop';
import {NewInternalError} from '@datawallet/bus-stop/lib/messages/internal';

import errorHandler from './express-middleware/error-handler';
import correlationIdTracking from './express-middleware/request-tracking';

import busLoggingMiddlewareFactory from './bus-middleware/log';
import sendMiddlewareFactory from './bus-middleware/send';

import metrics from './metrics';

/* using require to suppress deprecation warnings, see
   https://github.com/expressjs/morgan/issues/190 */
const logger = require('morgan');

logger.token('user', req =>
  typeof req.user === 'object' && req.user
    ? req.user.id
    : ((req.session && jsonwebtoken.decode(req.session.token)) || {}).sub ||
      'anonymous',
);
const requestLogger = logger(
  '[:user] :remote-addr :method :url :status :res[content-length] - :response-time ms',
  {
    skip: req => req.method === 'OPTIONS',
  },
);

const DEFAULT_MIDDLEWARES = [bodyParser.json({strict: false, limit: '1mb'})];

/**
 * @typedef {import('@datawallet/bus-stop').MessageHandler} MessageHandler
 * @typedef {{
 * schemaName: string
 * migrationsDir: string
 * }} PostgresBootstrapOptions
 *
 * @param {{
 * serviceName: string
 * port: number
 * frontendURL?: string | string[] | Function
 * passportStrategies?: {[x: string]: any}
 * busMessagesHandlers?: {[x: string]: MessageHandler[] | MessageHandler}
 * postgres?: PostgresBootstrapOptions
 * }} param0
 */
export default async function createExpressApp({
  serviceName,
  port,
  frontendURL,
  busMessagesHandlers,
  passportStrategies,
  postgres,
  middlewares = DEFAULT_MIDDLEWARES,
}) {
  if (port == null) {
    throw new Error(`Service bootstrap error:\`port\` missing`);
  }
  if (!serviceName) {
    throw new Error(`Service bootstrap error:\`serviceName\` missing`);
  }
  const log = debug(`${serviceName}:service-base`);
  const metricsLogger = metrics({serviceName});
  const app = express();
  app.set('port', port);
  app.set('trust proxy', true);

  app.use(requestLogger);

  middlewares.forEach(middleware => app.use(middleware));

  const usesBus =
    busMessagesHandlers && Object.keys(busMessagesHandlers).length;
  const usesPassport =
    passportStrategies && Object.keys(passportStrategies).length;
  const usesPostgres = postgres && Object.keys(postgres).length;

  if (usesPostgres) {
    if (!postgres.schemaName) {
      throw new Error(
        `Service bootstrap error:\`postgres.schemaName\` missing`,
      );
    }
    if (!postgres.migrationsDir) {
      throw new Error(
        `Service bootstrap error:\`postgres.migrationsDir\` missing`,
      );
    }
    const {default: migrate} = await import('./postgres/migrations');
    await migrate(postgres.schemaName, postgres.migrationsDir, log);
  }

  let closeBusConnection;
  if (usesBus) {
    const wrappedHandlers = Object.entries(busMessagesHandlers).reduce(
      (accum, [topic, handler]) => {
        const addLogger = busLoggingMiddlewareFactory({serviceName, topic});

        const wrappedHandler = async (message, delivery) => {
          const start = Date.now();

          const handlerLogger = addLogger(message, delivery);
          const loggerMiddlewareHack = (unused1, unused2, prevMiddlewares) => ({
            ...prevMiddlewares,
            log: handlerLogger.log,
          });

          const handlers = Array.isArray(handler)
            ? [loggerMiddlewareHack, sendMiddlewareFactory, ...handler]
            : [loggerMiddlewareHack, sendMiddlewareFactory, handler];

          try {
            await handlers.reduce(async (prev, fn) => {
              const result = await prev;
              return fn(message, delivery, result);
            }, Promise.resolve(null));
            const end = Date.now() - start;
            metricsLogger.timing(`bus_${topic}`, end);
            handlerLogger.log.info(`Finished after ${end}ms\n`);
          } catch (e) {
            handlerLogger.log.error(e);
            metricsLogger.count(`bus_${topic}_error`);
            try {
              await send(
                NewInternalError.serialize({
                  correlationId: message.correlationId,
                  logs: handlerLogger.log.getLogs(),
                  originalMessage: message,
                  error: {
                    stack: e.stack,
                    message: e.message,
                  },
                }),
              );
            } catch (fatalE) {
              console.log('Unrecoverable error', fatalE);
              console.log(message);
              console.log(handlerLogger.log.getLogs());
            }
          }
        };

        return {
          ...accum,
          [topic]: wrappedHandler,
        };
      },
      {},
    );

    closeBusConnection = await receiver({
      serviceName,
      handlers: wrappedHandlers,
    });
  }

  if (usesPassport) {
    app.use(passport.initialize());
    passport.serializeUser((user, done) => done(null, user));
    passport.deserializeUser((user, done) => done(null, user));

    Object.keys(passportStrategies).forEach(strategyName => {
      passport.use(strategyName, passportStrategies[strategyName]);
    });
  }

  if (frontendURL) {
    app.use(
      cors({
        origin: frontendURL,
      }),
    );
    app.options(
      '*',
      cors({
        origin: frontendURL,
      }),
    );
  }

  app.get('/', (req, res) => res.status(200).send());
  app.use(errorHandler(log));
  app.use(correlationIdTracking());

  const server = app.listen(app.get('port'), () => {
    log(`Running on port ${app.get('port')}`);
  });
  process.on('SIGUSR2', async () => {
    if (isDev) {
      log(`Restarting…`);
    }
    await Promise.all(
      [
        closeBusConnection && closeBusConnection(),
        usesPostgres && import('./postgres/query').then(({pool}) => pool.end()),
      ].filter(Boolean),
    );
    server.close();
    process.exit(0);
  });

  return app;
}
