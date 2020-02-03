import {resolve, join} from 'path';

import debugConfig from 'debug';
import {Router} from 'express';

import {NO_ACCOUNT_FRONT_END_URL as frontendURL} from '@datawallet/constants/urls';
import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import {port, postgresSchema} from './config';
import requestService from './services/request';
import updateRequest from './services/update-request';
import retrieveService from './services/retrieve';
import confirmService from './services/confirm';
import startLookupProcess from './services/start-process';
import verifyService from './services/verify';
import removeService from './services/remove';
import checkExisting from './services/check-existing';
import doNotSell from './services/do-not-sell';
import confirmDoNotSell from './services/confirm-do-not-sell';

import {updateRequest as handleUpdateRequest} from './handlers';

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
    [TOPICS.COSMOS_UPDATE_REQUEST_STATUS_OK]: handleUpdateRequest,
  },
})
  .then(app => {
    const router = Router();

    router.post('/request', requestService);
    router.put('/request', updateRequest);
    router.get('/retrieve', retrieveService);
    router.post('/confirm', confirmService);
    router.get('/confirm', confirmService);
    router.post('/verify', verifyService);
    router.post('/remove', removeService);
    router.post('/start-lookup-process', startLookupProcess);
    router.post('/check-existing', checkExisting);
    router.post('/do-not-sell', doNotSell);
    router.get('/confirm-do-not-sell', confirmDoNotSell);

    app.use('/data-lookup', router);
  })
  .catch(e => {
    log(e);
    process.exit(1);
  });
