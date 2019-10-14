import {resolve, join} from 'path';

import debugConfig from 'debug';
import {v4} from 'uuid';

import {send} from '@datawallet/bus-stop';
import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import routes from './routes';
import {
  optOutFromUseCases,
  addDataPointGroupRequestToUser,
} from './methods/users';
import {middleware} from './services/cosmos/wallets';
import {createCluster, getOne as getCluster} from './models/cluster';
import * as config from './config';
import {
  newCosmosOptOutFromUseCasesOk,
  newCosmosRequestOK,
  newCosmosUpdateRequestStatusOK,
} from '@datawallet/bus-stop/lib/messages/cosmos';
import {
  MsgAddDataPointGroupRequestToUser,
  MsgUpdateUserDataPointRequestGroup,
} from './services/cosmos/messages';
import sendSignedMessage, {
  adminData,
} from './services/cosmos/send-signed-message';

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
    [TOPICS.NEW_REQUEST]: middleware(
      async (message, user, {accept, reject}) => {
        log(message.body);
        const {
          userId,
          companyId,
          payload: {dataPointGroupIds},
          action,
          type,
          requestId,
        } = message.body;
        try {
          const txHash = await sendSignedMessage(
            MsgAddDataPointGroupRequestToUser({
              user: userId,
              dataPointGroupRequestId: requestId,
              dataPointGroupIds,
              action: action || type,
              sender: user.cosmosAddress,
            }),
            user.cluster.cosmosRestUrl,
            user,
          );

          const txData = await fetch(
            `${config.cosmosRestUrl}/txs/${txHash}`,
          ).then(x => x.json());
          console.log(txData);
          const txDetails = {
            hash: txHash,
            blockNumber: txData.height,
            msg: txData.tx.value.msg[0].type,
            params: txData.tx.value.msg[0].value,
          };

          const msg = newCosmosRequestOK({
            type,
            userId,
            companyId,
            requestId,
            payload: {dataPointGroupIds},
            txDetails,
          });
          await send(msg);
          await accept();
        } catch (e) {
          log(e);
          await reject(e);
        }
      },
    ),
    [TOPICS.UPDATE_REQUEST_STATUS]: async (message, {accept, reject}) => {
      console.log('> UPDATE_REQUEST_STATUS');
      try {
        const {requestId, companyId, status, downloadURL} = message.body;
        const {cosmosRestUrl} = await getCluster(companyId);

        const txHash = await sendSignedMessage(
          MsgUpdateUserDataPointRequestGroup({
            user: 'xxxx', // todo: we don't need this
            dataPointGroupRequestId: requestId,
            status,
            sender: adminData.cosmosAddress,
          }),
          cosmosRestUrl,
          adminData,
        );

        const txData = await fetch(
          `${config.cosmosRestUrl}/txs/${txHash}`,
        ).then(x => x.json());

        const msg = newCosmosUpdateRequestStatusOK({
          companyId,
          requestId,
          status,
          downloadURL,
          txDetails: {
            hash: txHash,
            blockNumber: txData.height,
            msg: txData.tx.value.msg[0].type,
            params: txData.tx.value.msg[0].value,
          },
        });
        await send(msg);
        await accept();
      } catch (e) {
        log(e);
        await reject(e);
      }
    },
    [TOPICS.OPT_OUT_FROM_USECASES]: async (message, {accept, reject}) => {
      const {userId, companyId, useCaseIds} = message.body;
      try {
        const {cosmosRestUrl} = await getCluster(companyId);
        const transactionHash = await optOutFromUseCases(userId, useCaseIds, {
          cosmosRestUrl,
        });

        const body = newCosmosOptOutFromUseCasesOk(useCaseIds, transactionHash);
        await send(TOPICS.COSMOS_OPT_OUT_FROM_USECASES_OK, body);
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
