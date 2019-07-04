import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';
import {signWithPrivateKey} from '@lunie/cosmos-keys';
import Cosmos from '@lunie/cosmos-api';

import StorageService from './services/storage';
import config from './config';

const app = express();

app.use(logger.tiny());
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

const getUserData = StorageService(/* dynamo */);
const cosmos = new Cosmos(config.cosmosRestUrl, 'engine');

app.use('/', async (req, res) => {
  // todo: verify id
  const id = req.headers['x-signed-user-id'];
  const {cosmosAddress, publicKey, privateKey} = await getUserData(id);

  await cosmos.send(
    cosmosAddress,
    {gas: '200000', memo: ''},
    [
      {
        type: req.path,
        ...req.body,
      },
    ],
    signMsg => {
      const signature = signWithPrivateKey(
        signMsg,
        Buffer.from('privateKey', 'hex'),
      );
      return {
        signature,
        publicKey: Buffer.from(publicKey, 'hex'),
      };
    },
  );
});

app.all(
  '*',
  (_, __, next) => next(new NotFoundError({message: 'Not found'})),
  errorHandler,
);

export default app;
