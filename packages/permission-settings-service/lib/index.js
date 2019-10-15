import {join, resolve} from 'path';

import debugConfig from 'debug';

import createExpressApp from '@datawallet/common/node/service-base';
import {FRONT_END_URL} from '@datawallet/constants/urls';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import {STATUSES, ACTIONS} from '@datawallet/constants/cosmos';

import activityRoutes from './services/activity/routes';
import choicesRoutes from './services/choices/routes';
import dataPointGroupsRoutes from './services/data-point-groups/routes';
import useCaseCategoriesRoutes from './services/use-case-categories/routes';
import useCaseRoutes from './services/use-cases/routes';
import requestRoutes from './services/requests/routes';
import * as config from './config';
import * as strategies from './strategies';
import {
  updateRequest,
  createRequest,
  getRequest,
} from './services/requests/models/request';
import {createActivityRow} from './services/activity/models/activity';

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
    [TOPICS.COSMOS_NEW_REQUEST_OK]: async (message, {accept, reject}) => {
      try {
        const {
          requestId,
          userId,
          payload: {dataPointGroupIds},
          type,
          txDetails,
        } = message.body;
        await createRequest({userId, dataPointGroupIds, action: type});
        await createActivityRow({
          userId,
          payload: {
            dataPointGroupIds,
            type,
            requestId,
            status: STATUSES.PENDING,
          },
          txDetails,
        });
        accept();
      } catch (e) {
        log(e);
        reject(e);
      }
    },

    [TOPICS.COSMOS_UPDATE_REQUEST_STATUS_OK]: async (message, {accept}) => {
      const {requestId, downloadURL, status, userId, txDetails} = message.body;
      const request = await getRequest(requestId);
      if (!request) {
        await createRequest({
          userId,
          status,
          action: ACTIONS.LOOKUP,
          downloadURL,
          dataPointGroupIds: ['*'],
        }); // likely a lookup request
        accept();
        return;
      }
      const {dataPointGroupIds, action: type} = request;

      await updateRequest(requestId, status, downloadURL);
      await createActivityRow({
        userId,
        payload: {
          dataPointGroupIds,
          type,
          requestId,
          status,
        },
        txDetails,
      });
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
