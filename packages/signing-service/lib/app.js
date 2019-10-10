import bodyParser from 'body-parser';
import debugConfig from 'debug';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';
import {isProduction} from '@datawallet/constants/environment';
import {receiver, send} from '@datawallet/bus-stop';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import newTransactionMined from '@datawallet/bus-stop/lib/messages/transaction-mined';
import {optOutFromUseCases} from './methods/users';
import {TRANSACTION_STATUS} from '@datawallet/constants/cosmos';
import {createCluster, getOne as getCluster} from './models/cluster';

const debug = debugConfig('server:app');
const app = express();

app.use(logger('tiny'));
app.use(helmet());
app.set('trust proxy', true); // for nginx + cloudflare
app.use(bodyParser.json());
app.use(cookieParser());

const corsOptions = {
  origin: '*',
  methods: ['GET', 'PUT', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
app.use(cors(corsOptions));

// health check
app.get('/', (_, res) => res.status(200).send());

receiver({
  serviceName: 'signing-service',
  handlers: {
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
        await reject(e);
      }
    },
    [TOPICS.NEW_COMPANY]: async (message, {accept}) => {
      const {companyId, cosmosRestUrl} = message.body;
      await createCluster({
        companyId,
        cosmosRestUrl,
      });
      accept();
    },
  },
});

app.use('*', (req, res, next) => {
  next({
    code: 404,
    message: 'Not found',
  });
});

// NOTE: This function does not use `next` but it's mandatory in express
// error-handling functions have four arguments instead of three: (err, req, res, next).
// See https://expressjs.com/en/guide/error-handling.html#writing-error-handlers
// for more information
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const code = err.code || 500;
  const msg = {error: 'Internal Server Error', status: code};
  if (!isProduction) {
    msg.error = err.message;
  }

  debug(err);
  return res.status(code).json(msg);
}
app.use(errorHandler);

export default app;
