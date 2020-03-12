import {join, resolve} from 'path';

import debugConfig from 'debug';

import createExpressApp from '@datawallet/common/node/service-base';
import corsMultiLevelSubdomain from '@datawallet/common/node/cors-multi-level-subdomain';
import {isDev} from '@datawallet/constants/environment';
import {
  FRONT_END_URL,
  SECURE_EXECUTION_IFRAME_URL,
  DUMMY_COMPANY_URL,
} from '@datawallet/constants/urls';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import {setDebugNamespace} from '@datawallet/common/node/postgres/query';
import router from './routes';
import * as config from './config';
import * as strategies from './strategies';
import handleNewRequest from './bus-messages-handlers/new-request';
import handleUpdateRequest from './bus-messages-handlers/update-request';
import handleChoiceChange from './bus-messages-handlers/choice-change';
import handleNewUserPrivateKey from './bus-messages-handlers/new-private-key';
import handlePublishedDraftSuccess from './bus-messages-handlers/published-draft-success';
import repositoryMiddlewareFactory from './repository/middleware/bus';

const serviceName = 'permission-settings-service';
const log = debugConfig('permission-settings-service:index');
setDebugNamespace(serviceName);

const repositoryMiddleware = repositoryMiddlewareFactory();

createExpressApp({
  serviceName,
  port: config.port,
  frontendURL: isDev
    ? [FRONT_END_URL, SECURE_EXECUTION_IFRAME_URL, DUMMY_COMPANY_URL]
    : corsMultiLevelSubdomain(FRONT_END_URL, [
        SECURE_EXECUTION_IFRAME_URL,
        DUMMY_COMPANY_URL,
      ]),
  postgres: {
    migrationsDir: resolve(join(__dirname, 'database', 'migrations')),
    schemaName: config.postgresSchema,
  },
  busMessagesHandlers: {
    [TOPICS.COSMOS_USER_CHOICE_CHANGE_OK]: handleChoiceChange,
    [TOPICS.COSMOS_NEW_REQUEST_OK]: handleNewRequest,
    [TOPICS.COSMOS_UPDATE_REQUEST_STATUS_OK]: handleUpdateRequest,
    [TOPICS.PUBLISHED_DRAFT_SUCCESS]: [
      repositoryMiddleware,
      handlePublishedDraftSuccess,
    ],
    [TOPICS.NEW_USER_PRIVATE_KEY]: handleNewUserPrivateKey,
  },
  passportStrategies: strategies,
})
  .then(app => {
    app.use(router);
  })
  .catch(e => {
    log(e.message);
    process.exit(1);
  });
