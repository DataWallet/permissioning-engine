import {resolve, join} from 'path';

import debugConfig from 'debug';
import {Router} from 'express';
import jsonwebtoken from 'jsonwebtoken';

import {
  NO_ACCOUNT_FRONT_END_URL as frontendURL,
  FRONT_END_URL as permissionSettingsFrontendURL,
} from '@datawallet/constants/urls';
import createExpressApp from '@datawallet/common/node/service-base';
import {gmFakePrivateKey} from '@datawallet/common/utils/keys';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import {port, postgresSchema} from './config';
import requestService from './services/request';
import retrieveService from './services/retrieve';
import confirmService from './services/confirm';
import verifyService from './services/verify';
import removeService from './services/remove';

import {updateRequest as handleUpdateRequest} from './handlers';
import {rejects} from 'assert';

const serviceName = 'request-service';
const log = debugConfig(`${serviceName}:index`);

createExpressApp({
  serviceName,
  port,
  postgres: {
    migrationsDir: resolve(join(__dirname, 'database', 'migrations')),
    schemaName: postgresSchema,
  },
  frontendURL,

  busMessagesHandlers: {
    [TOPICS.COSMOS_UPDATE_REQUEST_STATUS_OK]: async (
      message,
      {accept, reject},
    ) =>
      handleUpdateRequest(message)
        .then(() => accept())
        .catch(e => reject(e)),
  },
})
  .then(app => {
    const router = Router();

    router.post('/request', requestService);
    router.get('/retrieve', retrieveService);
    router.post('/confirm', confirmService);
    router.get('/confirm', confirmService);
    router.post('/verify', verifyService);
    router.post('/remove', removeService);

    app.use('/data-lookup', router);
  })
  .catch(e => {
    log(e);
    process.exit(1);
  });
