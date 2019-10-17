// eslint-disable-next-line import/order
import express from 'express';
import bodyParser from 'body-parser';
import jsonwebtoken from 'jsonwebtoken';
import debug from 'debug';
import cors from 'cors';
import logger from 'morgan';
import passport from 'passport';

import {receiver} from '@datawallet/bus-stop';

import errorHandler from './express-middleware/error-handler';
import correlationIdTracking from './express-middleware/request-tracking';
import busLogger from './bus-middleware/logger';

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

/**
 * @typedef {{
 * schemaName: string
 * migrationsDir: string
 * }} PostgresBootstrapOptions
 *
 * @param {{
 * serviceName: string
 * port: number
 * frontendURL?: string
 * passportStrategies?: {[x: string]: any}
 * busMessagesHandlers?: {[x: string]: import('@datawallet/bus-stop').MessageHandler}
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
}) {
  if (port == null) {
    throw new Error(`Service bootstrap error:\`port\` missing`);
  }
  if (!serviceName) {
    throw new Error(`Service bootstrap error:\`serviceName\` missing`);
  }
  const log = debug(`${serviceName}:service-base`);
  const app = express();
  app.set('port', port);

  app.use(requestLogger);
  app.use(bodyParser.json());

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
    const defaultMiddlewares = [
      // anything else
      busLogger,
    ];

    const wrappedHandlers = Object.keys(busMessagesHandlers).reduce(
      (accum, topic) => {
        const wrappedHandler = async (...args) => {
          const final = await defaultMiddlewares.reduce(async (prev, curr) => {
            const result = await prev;
            return curr({topic})(...result);
          }, Promise.resolve(args));
          busMessagesHandlers[topic](...final);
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
    log(`${serviceName} is running on port ${app.get('port')}`);
  });
  process.on('SIGUSR2', async () => {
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
