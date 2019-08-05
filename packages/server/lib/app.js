import {signWithPrivateKey} from '@lunie/cosmos-keys';
import {getNewWalletFromSeed} from '@lunie/cosmos-keys';
import {promisify} from 'util';
import {addOptedOutUseCaseToUser, removeOptedOutUseCaseFromUser} from '../scripts/newmsgs';
import Cosmos from '@lunie/cosmos-api';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';
import redis from 'redis';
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
  del: (id) =>
    delAsync(id),
};

const cosmos = new Cosmos(config.cosmosRestUrl, 'engine');
const adminMnemonic = 'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
const adminData = getNewWalletFromSeed(adminMnemonic);

// health check
app.get('/', (_, res) => res.status(200).send());

app.get('/users/:user/opted-out-use-cases', async (req, res) => {
  const response = await fetch(`${config.cosmosRestUrl}/permissions/users/${req.params.user}/opted-out-use-cases`).then(cosmosRes => cosmosRes.json());
  res.json(response).send();
});

app.get('/users/:user/data-point-requests', async (req, res) => {
  const response = await fetch(`${config.cosmosRestUrl}/permissions/users/${req.params.user}/data-point-requests`).then(cosmosRes => cosmosRes.json());
  res.json(response).send();
});

app.get('/permissions/data-points', async (req, res) => {
  const response = await fetch(`${config.cosmosRestUrl}/permissions/data-points`).then(cosmosRes => cosmosRes.json());
  res.json(response).send();
});

app.get('/permissions/categories', async (req, res) => {
  const categories = await storageImplementation.keys();
  res.json(categories).send();
});

app.post('/permissions/categories', async (req, res) => {
  const {id, name, description, useCaseIds} = req.body;
  await storageImplementation.set(id, {
    name,
    description,
    useCaseIds
  });
  res.status(201).send();
});

app.put('/permissions/categories/:categoryId', async (req, res) => {
  const {name, description, useCaseIds} = req.body;
  await storageImplementation.set(req.params.categoryId, {
    name,
    description,
    useCaseIds
  });
  res.status(200).send();
});

app.post('/permissions/categories/:categoryId/usecases/:useCaseId', async (req, res) => {
  const category = await storageImplementation.get(req.params.categoryId);
  if (category == null ) {
    res.status(404).send();
  }

  useCaseIds = category.useCaseIds.add(req.params.useCaseId);

  updatedCategory = {
    ...category,
    useCaseIds
  }

  await storageImplementation.set(id, updatedCategory);
});

app.delete('/permissions/categories/:categoryId/usecases/:useCaseId', async (req, res) => {
  // TODO: Validate that the usedase has no opted-out users. Also another validation?

  const category = await storageImplementation.get(req.params.categoryId);
  if (category == null ) {
    res.status(404).send();
  }

  updatedCategory = {
    ...category,
    useCaseIds: category.useCaseIds.filter(function(e) { return e !== req.params.useCaseId })
  }

  await storageImplementation.set(id, updatedCategory);
  res.status(200).send();
});

app.delete('/permissions/categories/:categoryId', async (req, res) => {
  // TODO: Validate that the category has no usecases
  const id = req.params.categoryId;
  await storageImplementation.del(id)
  res.status(200).send();
});

app.get('/permissions/categories/:categoryId', async (req, res) => {
  const category = await storageImplementation.get(req.params.categoryId);
  if (category == null ) {
    res.status(404).send();
  }
  const { name, description, useCaseIds } = category;
  const useCases = await Promise.all(useCaseIds.map(async useCaseId => await fetch(`${config.cosmosRestUrl}/permissions/use-cases/${useCaseId}`).then(cosmosRes => cosmosRes.json())));
  res.json({
    id: req.params.categoryId,
    name: name,
    description: description,
    useCases: useCases.map(useCase => ({
      ...useCase.useCase,
      dataPoints: useCase.dataPoints
    }))
  }).send();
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

async function sendSignedMessage(action) {
  const cosmosAddress = adminData.cosmosAddress;
  const publicKey = adminData.publicKey;
  const privateKey = adminData.privateKey;

  const cosmosResult = await cosmos.send(cosmosAddress, { gas: '200000', memo: '' }, [
    {
      ...action,
    },
  ], signMsg => {
    const signature = signWithPrivateKey(signMsg, Buffer.from(privateKey, 'hex'));
    return {
      signature,
      publicKey: Buffer.from(publicKey, 'hex'),
    };
  });
  await cosmosResult.included(); 
  return;
}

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
