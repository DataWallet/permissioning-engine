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
import {getNewWalletFromSeed} from '@lunie/cosmos-keys';


import useCaseCategories from './data/fake-data';
import {
  addOptedOutUseCaseToUser,
  removeOptedOutUseCaseFromUser,
} from '../scripts/newmsgs';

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

const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
const adminData = getNewWalletFromSeed(adminMnemonic);

// health check
app.get('/', (_, res) => res.status(200).send());

// only add users who were initialised in the genesis here
app.post('/unsafe-add-keys', async (req, res) => {
  const data = await storageImpl.get(req.body.id);
  if (!data) {
    await storageImpl.set(req.body.id, req.body.value);
    return res.status(200).send();
  }
  return res.status(200).send();
});

// // need to send it some coins (as an admin user)
// async function initialiseUser(userId) {
//   const [admin, user] = await Promise.all([
//     getUserData('admin'),
//     getUserData(userId),
//   ]);
//   const {included} = await cosmos.send(
//     admin.cosmosAddress,
//     {gas: '200000', memo: ''},
//     [
//       {
//         type: 'cosmos-sdk/MsgSend',
//         value: {
//           from_address: admin.cosmosAddress,
//           to_address: user.cosmosAddress,
//           amount: [
//             {
//               denom: 'dxt',
//               amount: '1',
//             },
//           ],
//         },
//       },
//     ],
//     signMsg => {
//       const signature = signWithPrivateKey(
//         signMsg,
//         Buffer.from(admin.privateKey, 'hex'),
//       );
//       return {
//         signature,
//         publicKey: Buffer.from(admin.publicKey, 'hex'),
//       };
//     },
//   );
//   await included();
//   return user;
// }

app.get('/permissions/categories', async (req, res) => {
  res.json(useCaseCategories).send();
});

app.get('/users/:user/opted-out-use-cases', async (req, res) => {
  const response = await fetch(
    `${config.cosmosRestUrl}/permissions/users/${
      req.params.user
    }/opted-out-use-cases`,
  ).then(cosmosRes => cosmosRes.json())
        .then(json => !json ? [] : json)
  res.json(response);
});

app.post('/users/:user/opted-out-use-cases', async (req, res) => {
  const {useCaseId} = req.body;

  const action = addOptedOutUseCaseToUser({
    useCaseId,
    user: req.params.user,
    sender: adminData.cosmosAddress,
  });

  await sendSignedMessage(action);

  res.status(200).send();
});

app.delete('/users/:user/opted-out-use-cases/:useCaseId', async (req, res) => {
  const useCaseId = req.params.useCaseId;

  const action = removeOptedOutUseCaseFromUser({
    useCaseId,
    user: req.params.user,
    sender: adminData.cosmosAddress,
  });

  await sendSignedMessage(action);

  res.status(200).send();
});

app.get('/permissions/categories/:category', async (req, res) => {
  const useCaseCategory = useCaseCategories.find(
    ({id}) => id == req.params.category,
  );
  const useCases = await Promise.all(
    useCaseCategory.useCases.map(
      async useCase =>
        await fetch(
          `${config.cosmosRestUrl}/permissions/use-cases/${useCase.useCaseId}`,
        ).then(cosmosRes => cosmosRes.json()),
    ),
  );
  res
    .json({
      name: useCaseCategory.name,
      description: useCaseCategory.description,
      useCases: useCases.map(useCase => ({
        ...useCase.useCase,
        dataPoints: useCase.dataPoints,
      })),
    })
});

// app.get('/user/:user_id', async (req, res) => {
//   const exists = await storageImpl.get(req.params.user_id);
//   console.log('user exists', exists);

//   // doesnt exist in cosmos or redis
//   if (!exists) {
//     const {cosmosAddress} = await initialiseUser(req.params.user_id);
//     res.json({cosmosAddress}).send();
//     return;
//   }

//   // exists in redis but not in cosmos
//   const account = await fetch(
//     `${config.cosmosRestUrl}/auth/accounts/${exists.cosmosAddress}`,
//   ).then(x => x.json());
//   if (account.value.address.length === 0) {
//     const {cosmosAddress} = await initialiseUser(req.params.user_id);
//     res.json({cosmosAddress}).send();
//     return;
//   }

//   res.json({cosmosAddress: exists.cosmosAddress}).send();
// });

// app.use('/', async (req, res) => {
//   if (req.method === 'GET') {
//     return proxyRequest(req, res, config.cosmosRestUrl);
//   }

//   return await sendSignedMessage(req, res);
// });

async function sendSignedMessage(action) {
  const {cosmosAddress, publicKey, privateKey} = adminData;
  const cosmosResult = await cosmos.send(
    cosmosAddress,
    {gas: '200000', memo: ''},
    [
      {
        ...action,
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
  return;
}

// app.all(
//   '*',
//   (_, __, next) => next(new NotFoundError({message: 'Not found'})),
//   errorHandler,
// );

export default app;
