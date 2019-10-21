import {resolve, join} from 'path';

import debugConfig from 'debug';

import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import routes from './routes';
import {ensureUserExists} from './services/cosmos/wallets';
import * as config from './config';
import {
  newRequest as handleNewRequest,
  updateRequest as handleUpdateRequest,
  newCompany as handleNewCompany,
  userChoiceChange as handleUserChoiceChange,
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
      ({body}) => ensureUserExists(body),
      async (message, {accept, reject}, {wallet, cluster}) =>
        handleNewRequest(message, {wallet, cluster})
          .then(() => accept())
          .catch(e => reject(e)),
    ],
    [TOPICS.UPDATE_REQUEST_STATUS]: async (message, {accept, reject}) =>
      handleUpdateRequest(message)
        .then(() => accept())
        .catch(e => reject(e)),
    [TOPICS.NEW_COMPANY]: async (message, {accept, reject}) =>
      handleNewCompany(message)
        .then(() => accept())
        .catch(e => reject(e)),
    [TOPICS.NEW_PUBLISHED_DRAFT]: [
      ({body}) => ensureUserExists(body),
      handleNewPublishedDraft,
    ],
    [TOPICS.USER_CHOICE_CHANGE]: [
      ({body}) => ensureUserExists(body),
      (message, {accept, reject}, opts) =>
        handleUserChoiceChange(message, opts)
          .then(() => accept())
          .catch(e => console.log(e) || accept(e)),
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
