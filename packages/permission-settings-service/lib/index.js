import {join, resolve} from 'path';

import debugConfig from 'debug';

import createExpressApp from '@datawallet/common/node/service-base';
import {FRONT_END_URL} from '@datawallet/constants/urls';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import activityRoutes from './services/activity/routes';
import choicesRoutes from './services/choices/routes';
import dataPointGroupsRoutes from './services/data-point-groups/routes';
import useCaseCategoriesRoutes from './services/use-case-categories/routes';
import useCaseRoutes from './services/use-cases/routes';
import requestRoutes from './services/requests/routes';
import * as config from './config';
import * as strategies from './strategies';
import {updateRequest} from './services/requests/models/request';

const serviceName = 'permission-settings-service';
const log = debugConfig('permission-settings-service:index');

createExpressApp({
  serviceName,
  port: config.port,
  frontendURL: FRONT_END_URL,
  postgres: {
    migrationsDir: resolve(join(__dirname, 'database', 'migrations')),
    schemaName: config.postgresSchema,
  },
  busMessagesHandlers: {
    [TOPICS.COSMOS_OPT_OUT_FROM_USECASES_OK]: () => {},
    [TOPICS.COSMOS_OPT_OUT_FROM_USECASES_ERR]: () => {},
    [TOPICS.UPDATE_REQUEST_STATUS]: async (message, {accept}) => {
      const {requestId, downloadURL, status} = message.body;
      await updateRequest(requestId, status, downloadURL);
      accept();
    },
  },
  passportStrategies: strategies,
})
  .then(app => {
    app.use('/permissions/categories', useCaseCategoriesRoutes);
    app.use('/permissions/data-point-groups', dataPointGroupsRoutes);
    app.use('/permissions/use-cases', useCaseRoutes);

    // TODO don't mount these under /users
    app.use('/users', activityRoutes);
    app.use('/users', choicesRoutes);
    app.use('/users', requestRoutes);
  })
  .catch(e => {
    log(e.message);
    process.exit(1);
  });
