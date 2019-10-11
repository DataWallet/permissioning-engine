import {resolve, join} from 'path';

import debugConfig from 'debug';
import {send} from '@datawallet/bus-stop';
import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import newTransactionMined from '@datawallet/bus-stop/lib/messages/transaction-mined';
import {TRANSACTION_STATUS} from '@datawallet/constants/cosmos';

import routes from './routes';
import {optOutFromUseCases} from './methods/users';
import {createCluster, getOne as getCluster} from './models/cluster';
import * as config from './config';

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
    [TOPICS.OPT_OUT_FROM_USECASES]: async (message, {accept, reject}) => {
      const {userId, companyId, useCaseIds} = message.body;
      try {
        const {cosmosRestUrl} = await getCluster(companyId);
        const transactionHash = await optOutFromUseCases(userId, useCaseIds, {
          cosmosRestUrl,
        });

        const body = newTransactionMined(
          transactionHash,
          TRANSACTION_STATUS.MINED,
        );
        await send(TOPICS.TRANSACTION_MINED, body);
        await accept();
      } catch (e) {
        log(e);
        await reject(e);
      }
    },
    [TOPICS.NEW_COMPANY]: async (message, {accept}) => {
      const {id: companyId, cosmosRestUrl} = message.body;
      console.log('> setting', companyId, 'cosmos_rest_url', cosmosRestUrl);
      await createCluster({
        companyId,
        cosmosRestUrl,
      });
      accept();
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
