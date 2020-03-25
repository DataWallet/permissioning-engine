import {resolve, join} from 'path';

import debugConfig from 'debug';
import {Router} from 'express';

import {NO_ACCOUNT_FRONT_END_URL} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';
import createExpressApp from '@datawallet/common/node/service-base';
import corsMultiLevelSubdomain from '@datawallet/common/node/cors-multi-level-subdomain';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import {setDebugNamespace} from '@datawallet/common/node/postgres/query';
import {port, postgresSchema} from './config';
import requestService from './services/request';
import updateRequest from './services/update-request';
import retrieveService from './services/retrieve';
import confirmService from './services/confirm';
import startLookupProcess from './services/start-process';
import verifyService from './services/verify';
import removeService from './services/remove';
import checkExisting from './services/check-existing';

import {updateRequest as handleUpdateRequest} from './handlers';

const serviceName = 'request-service';
const log = debugConfig(`${serviceName}:index`);
setDebugNamespace(serviceName);
createExpressApp({
  serviceName,
  port,
  postgres: {
    migrationsDir: resolve(join(__dirname, 'database', 'migrations')),
    schemaName: postgresSchema,
  },
  frontendURL: isDev
    ? NO_ACCOUNT_FRONT_END_URL
    : corsMultiLevelSubdomain(NO_ACCOUNT_FRONT_END_URL),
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

    app.use('/data-lookup', router);
  })
  .catch(e => {
    log(e);
    process.exit(1);
  });
