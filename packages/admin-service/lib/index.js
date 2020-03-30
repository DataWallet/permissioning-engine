// eslint-disable-next-line import/order
import {server, postgresSchema} from './config';
import {resolve, join} from 'path';
import session from 'express-session';
import xmlParser from 'express-xml-bodyparser';
import pgSession from 'connect-pg-simple';
import debug from 'debug';

import TOPICS from '@datawallet/bus-stop/lib/topics';
import {pool, setDebugNamespace} from '@datawallet/common/node/postgres/query';
import createExpressApp from '@datawallet/common/node/service-base';

import corsMultiLevelSubdomain from '@datawallet/common/node/cors-multi-level-subdomain';
import updateSubscriptionHandler from './bus-handlers/update-subscription';
import cosmosPublishedDraftErrorHandler from './bus-handlers/published-draft-error';
import cosmosPublishedDraftSuccessHandler from './bus-handlers/published-draft-success';
import cosmosUserChoiceChangeOKHandler from './bus-handlers/cosmos-user-choice-change-ok';
import cosmosNewRequestOkHandler from './bus-handlers/cosmos-new-request-ok';
import * as routes from './routes';
import * as strategies from './strategies';

const serviceName = 'admin-service';
const log = debug(`${serviceName}:index`);
setDebugNamespace(serviceName);

createExpressApp({
  serviceName,
  frontendURL: corsMultiLevelSubdomain(server.domain),
  port: server.port,
  busMessagesHandlers: {
    [TOPICS.COSMOS_NEW_REQUEST_OK]: cosmosNewRequestOkHandler,
    [TOPICS.COSMOS_USER_CHOICE_CHANGE_OK]: cosmosUserChoiceChangeOKHandler,
    [TOPICS.PUBLISHED_DRAFT_SUCCESS]: cosmosPublishedDraftSuccessHandler,
    [TOPICS.PUBLISHED_DRAFT_ERROR]: cosmosPublishedDraftErrorHandler,
    [TOPICS.UPDATE_SUBSCRIPTION]: updateSubscriptionHandler,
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

    app.use('/unprotected', routes.unprotected);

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

    Object.keys(routes)
      .filter(x => x !== 'unprotected')
      .forEach(routeName => {
        app.use(`/${routeName}`, routes[routeName]);
      });
  })
  .catch(err => {
    log(err);
    process.exit(1);
  });
