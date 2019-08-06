import {signWithPrivateKey, getNewWalletFromSeed} from '@lunie/cosmos-keys';

import {promisify} from 'util';
import Cosmos from '@lunie/cosmos-api';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import expressPino from 'express-pino-logger';
import helmet from 'helmet';
import redis from 'redis';
import {
  addOptedOutUseCaseToUser,
  removeOptedOutUseCaseFromUser,
  addDataPointRequestToUser,
} from '../scripts/newmsgs';
import * as config from './config';
import logger from './logger';

const app = express();

const expressLogger = expressPino({logger});

app.use(expressLogger);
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
const keysAsync = promisify(client.keys).bind(client);
const delAsync = promisify(client.del).bind(client);
const storageImplementation = {
  get: async id => {
    const value = await getAsync(id);
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  },
  keys: async () => {
    const value = await keysAsync('*');
    return value;
  },
  set: (id, value) =>
    setAsync(id, typeof value === 'string' ? value : JSON.stringify(value)),
  del: id => delAsync(id),
};

const cosmos = new Cosmos(config.cosmosRestUrl, 'engine');
const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
const adminData = getNewWalletFromSeed(adminMnemonic);

async function sendSignedMessage(action) {
  const {cosmosAddress} = adminData;
  const {publicKey} = adminData;
  const {privateKey} = adminData;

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
}

// health check
app.get('/', (_, res) => res.status(200).send());

app.get('/permissions/data-points', async (req, res) => {
  const response = await fetch(
    `${config.cosmosRestUrl}/permissions/data-points`,
  ).then(cosmosRes => cosmosRes.json());
  res.json(response).send();
});

app.get('/users/:user/data-point-requests', async (req, res) => {
  const response = await fetch(
    `${config.cosmosRestUrl}/permissions/users/${req.params.user}/data-point-requests`,
  ).then(cosmosRes => cosmosRes.json());
  res.json(response).send();
});

app.post('/users/:user/data-point-requests', async (req, res) => {
  const {dataPointId, action} = req.body;

  const cosmosAction = addDataPointRequestToUser({
    user: req.params.user,
    dataPointId,
    action,
    sender: adminData.cosmosAddress,
  });

  await sendSignedMessage(cosmosAction);

  res.status(201).send();
});

app.get('/permissions/categories', async (req, res) => {
  const categoryIds = await storageImplementation.keys();
  const categories = await Promise.all(
    categoryIds.map(async categoryId => {
      const {name, description} = await storageImplementation.get(categoryId);
      return {
        id: categoryId,
        name,
        description,
      };
    }),
  );
  res.json(categories).send();
});

app.get('/permissions/categories/:categoryId', async (req, res) => {
  const category = await storageImplementation.get(req.params.categoryId);
  if (category == null) {
    res.status(404).send();
  } else {
    const {name, description, useCaseIds} = category;
    const useCases = await Promise.all(
      useCaseIds.map(async useCaseId =>
        fetch(
          `${config.cosmosRestUrl}/permissions/use-cases/${useCaseId}`,
        ).then(cosmosRes => cosmosRes.json()),
      ),
    );
    res
      .json({
        id: req.params.categoryId,
        name,
        description,
        useCases: useCases.map(useCase => ({
          ...useCase.useCase,
          dataPoints: useCase.dataPoints,
        })),
      })
      .send();
  }
});

app.post('/permissions/categories', async (req, res) => {
  const {id, name, description, useCaseIds} = req.body;
  await storageImplementation.set(id, {
    name,
    description,
    useCaseIds,
  });
  res.status(201).send();
});

app.put('/permissions/categories/:categoryId', async (req, res) => {
  const {name, description, useCaseIds} = req.body;
  await storageImplementation.set(req.params.categoryId, {
    name,
    description,
    useCaseIds,
  });
  res.status(200).send();
});

app.post(
  '/permissions/categories/:categoryId/usecases/:useCaseId',
  async (req, res) => {
    const category = await storageImplementation.get(req.params.categoryId);
    if (category == null) {
      res.status(404).send();
    }

    const useCaseIds = category.useCaseIds.add(req.params.useCaseId);

    const updatedCategory = {
      ...category,
      useCaseIds,
    };

    await storageImplementation.set(req.params.categoryId, updatedCategory);
  },
);

app.delete(
  '/permissions/categories/:categoryId/usecases/:useCaseId',
  async (req, res) => {
    // TODO: Validate that the usedase has no opted-out users. Also another validation?

    const category = await storageImplementation.get(req.params.categoryId);
    if (category == null) {
      res.status(404).send();
    }

    const updatedCategory = {
      ...category,
      useCaseIds: category.useCaseIds.filter(e => e !== req.params.useCaseId),
    };

    await storageImplementation.set(req.params.categoryId, updatedCategory);
    res.status(200).send();
  },
);

app.delete('/permissions/categories/:categoryId', async (req, res) => {
  // TODO: Validate that the category has no usecases
  await storageImplementation.del(req.params.categoryId);
  res.status(200).send();
});

app.get('/users/:user/opted-out-use-cases', async (req, res) => {
  const response = await fetch(
    `${config.cosmosRestUrl}/permissions/users/${req.params.user}/opted-out-use-cases`,
  )
    .then(cosmosRes => cosmosRes.json())
    .then(json => (!json ? [] : json));
  res.json(response);
});

app.post('/users/:user/opted-out-use-cases', async (req, res) => {
  const {useCaseId} = req.body;

  const cosmosAction = addOptedOutUseCaseToUser({
    useCaseId,
    user: req.params.user,
    sender: adminData.cosmosAddress,
  });

  await sendSignedMessage(cosmosAction);

  res.status(201).send();
});

app.delete('/users/:user/opted-out-use-cases/:useCaseId', async (req, res) => {
  const {useCaseId} = req.params;

  const cosmosAction = removeOptedOutUseCaseFromUser({
    useCaseId,
    user: req.params.user,
    sender: adminData.cosmosAddress,
  });

  await sendSignedMessage(cosmosAction);

  res.status(201).send();
});

// only add users who were initialised in the genesis here
// app.post('/unsafe-add-keys', async (req, res) => {
//   const data = await storageImplementation.get(req.body.id);
//   if (!data) {
//     await storageImplementation.set(req.body.id, req.body.value);
//     return res.status(200).send();
//   }
//   return res.status(200).send();
// });

// app.get('/user/:user_id', async (req, res) => {
//   const exists = await storageImplementation.get(req.params.user_id);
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

// app.all(
//   '*',
//   (_, __, next) => next(new NotFoundError({message: 'Not found'})),
//   errorHandler,
// );

export default app;
