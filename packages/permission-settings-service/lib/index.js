import {join, resolve} from 'path';

import debugConfig from 'debug';

import createExpressApp from '@datawallet/common/node/service-base';
import {FRONT_END_URL} from '@datawallet/constants/urls';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import activityRoutes from './services/activity/routes';
import choicesRoutes from './services/choices/routes';
import dataPointGroupsRoutes from './services/data-point-groups/routes';
import useCaseRoutes from './services/use-cases/routes';
import businessCategoriesRoutes from './services/business-categories/routes';
import requestRoutes from './services/requests/routes';
import userRoutes from './services/user/routes';
import * as config from './config';
import * as strategies from './strategies';
import handleNewRequest from './services/requests/handlers/new-request';
import handleUpdateRequest from './services/requests/handlers/update-request';
import handleChoiceChange from './services/choices/handlers/change';
import handleNewUserPrivateKey from './services/user/handlers/new-private-key';
import handlePublishedDraftSuccess from './services/use-cases/handlers/published-draft-success';
import repositoryMiddlewareFactory from './repository/middleware/bus';

const serviceName = 'permission-settings-service';
const log = debugConfig('permission-settings-service:index');

const repositoryMiddleware = repositoryMiddlewareFactory();

createExpressApp({
  serviceName,
  port: config.port,
  frontendURL: FRONT_END_URL,
  postgres: {
    migrationsDir: resolve(join(__dirname, 'database', 'migrations')),
    schemaName: config.postgresSchema,
  },
  busMessagesHandlers: {
    [TOPICS.COSMOS_USER_CHOICE_CHANGE_OK]: handleChoiceChange,
    [TOPICS.COSMOS_NEW_REQUEST_OK]: handleNewRequest,
    [TOPICS.COSMOS_UPDATE_REQUEST_STATUS_OK]: handleUpdateRequest,
    [TOPICS.PUBLISHED_DRAFT_SUCCESS]: [
      repositoryMiddleware,
      handlePublishedDraftSuccess,
    ],
    [TOPICS.NEW_USER_PRIVATE_KEY]: handleNewUserPrivateKey,
  },
  passportStrategies: strategies,
})
  .then(app => {
    app.use('/permissions/data-point-groups', dataPointGroupsRoutes);
    app.use('/permissions/use-cases', useCaseRoutes);
    app.use('/permissions/business-categories', businessCategoriesRoutes);

    app.use('/users', userRoutes);

    // TODO don't mount these under /users
    app.use('/users', activityRoutes);
    app.use('/users', choicesRoutes);
    app.use('/users', requestRoutes);
  })
  .catch(e => {
    log(e.message);
    process.exit(1);
  });
