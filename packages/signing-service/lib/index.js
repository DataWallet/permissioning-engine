import {resolve, join} from 'path';

import debugConfig from 'debug';

import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import routes from './routes';
import walletMiddleware from './services/cosmos/wallet-middleware';
import clusterMiddleware from './services/cosmos/cluster-middleware';
import * as config from './config';
import {
  newRequest as handleNewRequest,
  updateRequest as handleUpdateRequest,
  newCompany as handleNewCompany,
  userChoiceChange as handleUserChoiceChange,
  grantDraftDeployToUser as handleGrantDraftDeployToUser,
  revokeDraftDeployFromUser as handleRevokeDraftDeployFromUser,
} from './handlers';
import handleNewPublishedDraft from './handlers/new-published-draft';

const serviceName = 'signing-service';
const log = debugConfig(`${serviceName}:index`);

createExpressApp({
  serviceName,
  port: config.port,
  postgres: {
    migrationsDir: resolve(
      join(__dirname, 'services', 'database', 'migrations'),
    ),
    schemaName: config.postgresSchema,
  },
  busMessagesHandlers: {
    [TOPICS.NEW_REQUEST]: [
      clusterMiddleware,
      walletMiddleware,
      handleNewRequest,
    ],
    [TOPICS.UPDATE_REQUEST_STATUS]: [clusterMiddleware, handleUpdateRequest],
    [TOPICS.NEW_COMPANY]: [handleNewCompany],
    [TOPICS.NEW_PUBLISHED_DRAFT]: [
      clusterMiddleware,
      walletMiddleware,
      handleNewPublishedDraft,
    ],
    [TOPICS.USER_CHOICE_CHANGE]: [
      clusterMiddleware,
      walletMiddleware,
      handleUserChoiceChange,
    ],
    [TOPICS.GRANT_DRAFT_DEPLOY_TO_USER]: [
      clusterMiddleware,
      walletMiddleware,
      handleGrantDraftDeployToUser,
    ],
    [TOPICS.REVOKE_DRAFT_DEPLOY_FROM_USER]: [
      clusterMiddleware,
      walletMiddleware,
      handleRevokeDraftDeployFromUser,
    ],
  },
})
  .then(app => {
    app.use('/', routes);
  })
  .catch(err => {
    log(err.message);
    process.exit(1);
  });
