// eslint-disable-next-line import/order
import {server, postgresSchema} from './config';

import {resolve, join} from 'path';
import debug from 'debug';
import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import routes from './routes';
import * as requests from './models/requests';

const serviceName = 'data-upload-service';
const log = debug(`${serviceName}:index`);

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
    [TOPICS.NEW_REQUEST]: async (message, {accept, reject}) => {
      try {
        const {requestId, companyId, userId} = message.body;
        await requests.insertOne({requestId, companyId, userId});
        await accept();
      } catch (e) {
        log(e);
        await reject(e); // todo: figure out how to drop messages when rejected
      }
    },
  },
})
  .then(app => {
    app.use('/', routes);
  })
  .catch(err => {
    log(err.message);
    process.exit(1);
  });
