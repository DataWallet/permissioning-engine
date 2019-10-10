import debugConfig from 'debug';
import createExpressApp from '@datawallet/common/node/service-base';
import activityRoutes from './services/activity/routes';
import choicesRoutes from './services/choices/routes';
import dataPointGroupsRoutes from './services/data-point-groups/routes';
import useCaseCategoriesRoutes from './services/use-case-categories/routes';
import useCaseRoutes from './services/use-cases/routes';
import * as config from './config';

const serviceName = 'permission-settings-service';
const log = debugConfig('permission-settings-service:index');

createExpressApp({
  serviceName,
  port: config.port,
  // todo: postgres
  // todo: busMessagesHandlers
})
  .then(app => {
    app.use('/permissions/categories', useCaseCategoriesRoutes);
    app.use('/permissions/data-point-groups', dataPointGroupsRoutes);
    app.use('/permissions/use-cases', useCaseRoutes);

    // TODO don't mount these under /users
    app.use('/users', activityRoutes);
    app.use('/users', choicesRoutes);
  })
  .catch(e => {
    log(e.message);
    process.exit(1);
  });
