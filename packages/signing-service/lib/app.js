import http from 'http';
import {parse} from 'url';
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
const storageImpl = {
  get: promisify(client.get).bind(client),
  has: promisify(client.exists).bind(client),
  set: promisify(client.set).bind(client),
};
const getUserData = StorageService(storageImpl);
const cosmos = new Cosmos(config.cosmosRestUrl, 'engine');

function proxyRequest(clientReq, clientRes, url) {
  const {hostname, port, pathname} = parse(url);
  const options = {
    hostname,
    port,
    path: pathname,
    method: clientReq.method,
    headers: clientReq.headers,
  };
  const proxy = http.request(options, proxyRes => {
    clientRes.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(
      clientRes,
      {end: true},
    );
  });
  clientReq.pipe(
    proxy,
    {end: true},
  );
  proxy.on('error', e => {
    clientRes.status(500).end();
    proxy.end();
    console.log(e);
  });
}

// health check
app.get('/', (_, res) => res.status(200).send());

app.use('/', async (req, res) => {
  if (req.method === 'GET') {
    console.log('hier');
    return proxyRequest(req, res, config.cosmosRestUrl);
  }

  // todo: verify id
  const id = req.headers['x-signed-user-id'];
  const {cosmosAddress, publicKey, privateKey} = await getUserData(id);

  const {included} = await cosmos.send(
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
        Buffer.from(privateKey, 'hex'),
      );
      return {
        signature,
        publicKey: Buffer.from(publicKey, 'hex'),
      };
    },
  );
  await included();
  return res.status(200).send();
});

// app.all(
//   '*',
//   (_, __, next) => next(new NotFoundError({message: 'Not found'})),
//   errorHandler,
// );

export default app;
