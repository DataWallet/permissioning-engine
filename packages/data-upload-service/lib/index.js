// eslint-disable-next-line import/order
import {server, postgresSchema} from './config';

import {resolve, join} from 'path';
import debug from 'debug';
import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {CosmosNewRequestOk} from '@datawallet/bus-stop/lib/messages/cosmos';
import routes from './routes';
import * as requests from './models/requests';

const serviceName = 'data-upload-service';
const appLog = debug(`${serviceName}:index`);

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
    [TOPICS.COSMOS_NEW_REQUEST_OK]: async (
      message,
      {accept, reject},
      {log},
    ) => {
      try {
        const report = CosmosNewRequestOk.validate(message);
        if (report.hasErrors) {
          reject({
            condition: PRECONDITION_FAILED,
            description: report.toString(),
          });
          return;
        }

        accept();

        const {requestId, companyId, userId} = CosmosNewRequestOk.parse(
          message,
        );

        await requests.insertOne({requestId, companyId, userId});
      } catch (e) {
        log.error(e);
      }
    },
  },
})
  .then(app => {
    app.use('/', routes);
  })
  .catch(err => {
    appLog(err.message);
    process.exit(1);
  });
