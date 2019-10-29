// eslint-disable-next-line import/order
import {server, postgresSchema} from './config';
import {resolve, join} from 'path';
import session from 'express-session';
import xmlParser from 'express-xml-bodyparser';
import pgSession from 'connect-pg-simple';
import debug from 'debug';

import TOPICS from '@datawallet/bus-stop/lib/topics';
import {pool} from '@datawallet/common/node/postgres/query';
import createExpressApp from '@datawallet/common/node/service-base';

import * as strategies from './strategies';
import * as routes from './routes';
import * as busMessagesHandlers from './bus-handlers';

const serviceName = 'admin-service';
const log = debug(`${serviceName}:index`);

createExpressApp({
  serviceName,
  frontendURL: server.frontendURL,
  port: server.port,
  busMessagesHandlers: {
    [TOPICS.COSMOS_NEW_REQUEST_OK]: async (message, {accept, reject}) => {
      try {
        await busMessagesHandlers.cosmosNewRequestOkHandler(message);
        accept();
      } catch (e) {
        reject(e);
      }
    },
    [TOPICS.PUBLISHED_DRAFT_SUCCESS]: async (message, {accept, reject}) => {
      try {
        await busMessagesHandlers.cosmosPublishedDraftSuccessHandler(message);
        accept();
      } catch (e) {
        reject(e);
      }
    },
  },
  passportStrategies: strategies,
  postgres: {
    migrationsDir: resolve(
      join(__dirname, 'services', 'database', 'migrations'),
    ),
    schemaName: postgresSchema,
  },
})
  .then(app => {
    app.use(xmlParser());

    const PGSessionStore = pgSession(session);
    app.use(
      session({
        secret: server.sessionSecret,
        resave: false,
        saveUninitialized: false,
        unset: 'destroy',
        store: new PGSessionStore({
          pool,
          schemaName: postgresSchema.split('.')[0],
          tableName: 'user_sessions',
        }),
      }),
    );

    Object.keys(routes).forEach(routeName => {
      app.use(`/${routeName}`, routes[routeName]);
    });
  })
  .catch(err => {
    log(err);
    process.exit(1);
  });
