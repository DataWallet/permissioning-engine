// eslint-disable-next-line import/order
import {port, postgresSchema} from './config';
import {resolve, join} from 'path';
import debug from 'debug';

import TOPICS from '@datawallet/bus-stop/lib/topics';
import createExpressApp from '@datawallet/common/node/service-base';

import internalErrorHandler from './handler';

const serviceName = 'jon-snow';
const log = debug(`${serviceName}:index`);

createExpressApp({
  serviceName,
  port,
  busMessagesHandlers: {
    [TOPICS.INTERNAL_ERROR]: internalErrorHandler,
  },
  postgres: {
    migrationsDir: resolve(join(__dirname, 'migrations')),
    schemaName: postgresSchema,
  },
}).catch(err => {
  log(err);
  process.exit(1);
});
