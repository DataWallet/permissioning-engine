import {promisify} from 'util';

import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';
import redis from 'redis';
import {signWithPrivateKey} from '@lunie/cosmos-keys';
import Cosmos from '@lunie/cosmos-api';

import StorageService from './services/storage';
import * as config from './config';
import proxyRequest from './proxy';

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

const client = redis.createClient(config.redis);
const getAsync = promisify(client.get).bind(client);
const setAsync = promisify(client.set).bind(client);
const storageImpl = {
  get: async id => {
    const value = await getAsync(id);
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  },
  set: (id, value) =>
    setAsync(id, typeof value === 'string' ? value : JSON.stringify(value)),
};
const getUserData = StorageService(storageImpl);
const cosmos = new Cosmos(config.cosmosRestUrl, 'engine');

// health check
app.get('/', (_, res) => res.status(200).send());

app.post('/unsafe-add-keys', async (req, res) => {
  const data = await storageImpl.get(req.body.id);
  if (!data) {
    await storageImpl.set(req.body.id, req.body.value);
    return res.status(200).send();
  }
  return res.status(200).send();
});

app.use('/', async (req, res) => {
  if (req.method === 'GET') {
    return proxyRequest(req, res, config.cosmosRestUrl);
  }

  // todo: verify id
  const id = req.headers['x-signed-user-id'];
  const {cosmosAddress, publicKey, privateKey} = await getUserData(id);

  const cosmosResult = await cosmos.send(
    cosmosAddress,
    {gas: '200000', memo: ''},
    [
      {
        ...req.body,
      },
    ],
    signMsg => {
      const signature = signWithPrivateKey(
        signMsg,
        Buffer.from(privateKey, 'hex'),
      );
      return {
        signature,
        publicKey: Buffer.from(publicKey, 'hex'),
      };
    },
  );
  await cosmosResult.included();
  return res.status(200).send();
});

// app.all(
//   '*',
//   (_, __, next) => next(new NotFoundError({message: 'Not found'})),
//   errorHandler,
// );

export default app;
