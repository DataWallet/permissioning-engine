// eslint-disable-next-line import/order
import {server, postgresSchema} from './config';

import {resolve, join} from 'path';
import debug from 'debug';
import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import {setDebugNamespace} from '@datawallet/common/node/postgres/query';
import handleCosmosNewRequestOk from './handlers/cosmos-new-request-ok';
import routes from './routes';

const serviceName = 'data-upload-service';
const appLog = debug(`${serviceName}:index`);
setDebugNamespace(serviceName);

createExpressApp({
  serviceName,
  port: server.port,
  postgres: {
    migrationsDir: resolve(
      join(__dirname, 'services', 'database', 'migrations'),
    ),
    schemaName: postgresSchema,
  },
  frontendURL: server.frontendURL,
  busMessagesHandlers: {
    [TOPICS.COSMOS_NEW_REQUEST_OK]: handleCosmosNewRequestOk,
  },
})
  .then(app => {
    app.use('/', routes);
  })
  .catch(err => {
    appLog(err.message);
    process.exit(1);
  });
