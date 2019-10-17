import {resolve, join} from 'path';

import debugConfig from 'debug';

import {send} from '@datawallet/bus-stop';
import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import {
  newCosmosOptOutFromUseCasesOk,
  newCosmosRequestOK,
  newCosmosUpdateRequestStatusOK,
} from '@datawallet/bus-stop/lib/messages/cosmos';

import routes from './routes';
import {optOutFromUseCases} from './methods/users';
import {ensureUserExists} from './services/cosmos/wallets';
import {createCluster, getOne as getCluster} from './models/cluster';
import {getOne as getWallet} from './models/wallet';
import * as config from './config';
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
    // todo: refactor these handlers majorly w/ middleware and
    // a service architecture https://datawallet.atlassian.net/jira/software/projects/PE/boards/9/backlog?selectedIssue=PE-272
    [TOPICS.NEW_REQUEST]: [
      ({body}) => ensureUserExists(body),
      async ({body, correlationId}, {accept, reject}) => {
        const {
          userId,
          companyId,
          payload: {dataPointGroupIds, lookupData},
          action,
          type,
          requestId,
        } = body;

        const wallet = await getWallet(userId);
        const cluster = await getCluster(companyId);

        try {
          const txHash = await sendSignedMessage(
            MsgAddDataPointGroupRequestToUser({
              user: userId,
              dataPointGroupRequestId: requestId,
              dataPointGroupIds,
              action: action || type,
              sender: wallet.cosmosAddress,
            }),
            cluster.cosmosRestUrl,
            wallet,
          );

          const txData = await fetch(
            `${cluster.cosmosRestUrl}/txs/${txHash}`,
          ).then(x => x.json());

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
            payload: {dataPointGroupIds, lookupData},
            txDetails,
            correlationId,
          });
          await send(msg);
          accept();
        } catch (e) {
          log(e);
          reject(e);
        }
      },
    ],
    [TOPICS.UPDATE_REQUEST_STATUS]: async ({body, correlationId}, {accept}) => {
      try {
        const {requestId, companyId, userId, status, downloadURL} = body;
        const {cosmosRestUrl} = await getCluster(companyId);

        const txHash = await sendSignedMessage(
          MsgUpdateUserDataPointRequestGroup({
            user: userId,
            dataPointGroupRequestId: requestId,
            status,
            sender: adminData.cosmosAddress,
          }),
          cosmosRestUrl,
          adminData,
        );

        const txData = await fetch(`${cosmosRestUrl}/txs/${txHash}`).then(x =>
          x.json(),
        );

        const msg = newCosmosUpdateRequestStatusOK({
          companyId,
          requestId,
          userId,
          status,
          downloadURL,
          txDetails: {
            hash: txHash,
            blockNumber: txData.height,
            msg: txData.tx.value.msg[0].type,
            params: txData.tx.value.msg[0].value,
          },
          correlationId,
        });
        await send(msg);
        accept();
      } catch (e) {
        log(e);
        accept();
      }
    },
    [TOPICS.OPT_OUT_FROM_USECASES]: async (
      {body, correlationId},
      {accept, reject},
    ) => {
      const {userId, companyId, useCaseIds} = body;
      try {
        const {cosmosRestUrl} = await getCluster(companyId);
        const transactionHash = await optOutFromUseCases(userId, useCaseIds, {
          cosmosRestUrl,
        });

        await send(
          newCosmosOptOutFromUseCasesOk({
            useCaseIds,
            transactionHash,
            correlationId,
          }),
        );
        accept();
      } catch (e) {
        log(e);
        reject(e);
      }
    },
    [TOPICS.NEW_COMPANY]: async ({body}, {accept}) => {
      const {id: companyId, cosmosRestUrl} = body;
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
