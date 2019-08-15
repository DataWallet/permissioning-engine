import {signWithPrivateKey, getNewWalletFromSeed} from '@lunie/cosmos-keys';
import Cosmos from '@lunie/cosmos-api';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import expressPino from 'express-pino-logger';
import helmet from 'helmet';
import * as uuid from 'uuid';
import {
  getCategories,
  getCategory,
  setCategory,
  deleteCategory,
} from './services/use-case-categories-storage';
import {
  addItem as trackActivity,
  getItems as getActivity,
} from './services/user-activity-storage';
import {createRequest, getRequests} from './services/request-storage';

import {
  addOptedOutUseCaseToUser,
  removeOptedOutUseCaseFromUser,
  addDataPointGroupRequestToUser,
} from '../scripts/newmsgs';
import * as config from './config';
import logger from './logger';
import STATUSES from './statuses';
import dataLookup from './services/data-lookup';
import {
  handleDeletion,
  handleDownload,
  handleLookup,
} from './services/webhooks';

const app = express();

const expressLogger = expressPino({logger});

// app.use(expressLogger);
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

const cosmos = new Cosmos(config.cosmosRestUrl, 'engine');
const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
const adminData = getNewWalletFromSeed(adminMnemonic);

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
  return cosmosResult.hash;
}

// health check
app.get('/', (_, res) => res.status(200).send());

app.get('/permissions/data-point-groups', async (req, res) => {
  const response = await fetch(
    `${config.cosmosRestUrl}/permissions/data-point-groups`,
  ).then(cosmosRes => cosmosRes.json());
  res.json(response);
});

app.get('/users/:user/data-point-group-requests', async (req, res) => {
  // const response = await fetch(
  //   `${config.cosmosRestUrl}/permissions/users/${
  //     req.params.user
  //   }/data-point-group-requests`,
  // ).then(cosmosRes => cosmosRes.json());
  // res.json(response);

  const requests = await getRequests(req.params.user);
  res.json(requests);
});

app.post('/users/:user/data-point-group-requests', async (req, res) => {
  const {user} = req.params;
  const dataPointGroupRequestId = uuid.v4();

  // need to rethink how this works with sequence ids
  // eslint-disable-next-line
  for (const {dataPointGroupId, action} of req.body) {
    const cosmosAction = addDataPointGroupRequestToUser({
      dataPointGroupRequestId,
      user,
      dataPointGroupId,
      action,
      sender: adminData.cosmosAddress,
    });

    // eslint-disable-next-line
    const hash = await sendSignedMessage(cosmosAction);

    // eslint-disable-next-line
    const dataPointGroup = await fetch(
      `${config.cosmosRestUrl}/permissions/data-point-groups/${dataPointGroupId}`,
    ).then(x => x.json());

    trackActivity(user, {
      dataPointGroupRequestId,
      dataPointGroup: dataPointGroup.name,
      dataPointGroupId,
      txHash: hash,
      status: action,
      sender: adminData.cosmosAddress,
    });

    createRequest(user, action, {
      dataPointGroupId,
      requestId: dataPointGroupRequestId,
    });
    fetch(`http://localhost:7777/requests/${action}`, {
      headers: {
        'content-type': 'application/json',
      },
      method: 'post',
      body: JSON.stringify({
        requestId: dataPointGroupRequestId,
        dataPointGroupId,
        user,
      }),
    });
  }

  res.status(201).send();
});

app.get('/permissions/categories', async (req, res) => {
  const categories = await getCategories();
  res.json(categories);
});

app.get('/permissions/categories/:categoryId', async (req, res) => {
  const category = await getCategory(req.params.categoryId);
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
    res.json({
      id: req.params.categoryId,
      name,
      description,
      useCases: useCases.map(useCase => ({
        ...useCase.useCase,
        dataPointGroups: useCase.dataPointGroups,
      })),
    });
  }
});

app.post('/permissions/categories', async (req, res) => {
  const {id, name, description, useCaseIds} = req.body;
  await setCategory(id, {
    name,
    description,
    useCaseIds,
  });
  res.status(201).send();
});

app.put('/permissions/categories/:categoryId', async (req, res) => {
  const {name, description, useCaseIds} = req.body;
  await setCategory(req.params.categoryId, {
    name,
    description,
    useCaseIds,
  });
  res.status(200).send();
});

app.post(
  '/permissions/categories/:categoryId/usecases/:useCaseId',
  async (req, res) => {
    const category = await getCategory(req.params.categoryId);
    if (category == null) {
      res.status(404).send();
      return;
    }

    const useCaseIds = category.useCaseIds.add(req.params.useCaseId);

    const updatedCategory = {
      ...category,
      useCaseIds,
    };

    await setCategory(req.params.categoryId, updatedCategory);
    res.status(200).send();
  },
);

app.delete(
  '/permissions/categories/:categoryId/usecases/:useCaseId',
  async (req, res) => {
    // TODO: Validate that the usedase has no opted-out users. Also any other validation?
    const category = await getCategory(req.params.categoryId);
    if (category == null) {
      res.status(404).send();
    }

    const updatedCategory = {
      ...category,
      useCaseIds: category.useCaseIds.filter(e => e !== req.params.useCaseId),
    };

    await setCategory(req.params.categoryId, updatedCategory);
    res.status(200).send();
  },
);

app.delete('/permissions/categories/:categoryId', async (req, res) => {
  // TODO: Validate that the category has no usecases?
  await deleteCategory(req.params.categoryId);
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

app.get('/users/:user/activity', async (req, res) => {
  const activityList = await getActivity(req.params.user);
  const activityListWithTxDetails = await Promise.all(
    activityList.map(activity =>
      fetch(`${config.cosmosRestUrl}/txs/${activity.txHash}`)
        .then(r => r.json())
        .then(txData => ({
          ...activity,
          txDetails: {
            blockNumber: txData.height,
            msg: txData.tx.value.msg[0].type,
            params: txData.tx.value.msg[0].value,
          },
        })),
    ),
  );
  return res.json(activityListWithTxDetails);
});

app.get('/users/:user/activity/category/:categoryId', async (req, res) => {
  const activityList = await getActivity(req.params.user);
  const category = await getCategory(req.params.categoryId);
  const categoryActivityList = activityList.filter(
    activity =>
      'useCaseId' in activity &&
      category.useCaseIds.includes(activity.useCaseId),
  );
  // TODO: Implement this in a better way
  const mostRecentCategoryActivities = [];
  categoryActivityList.forEach(categoryActivity => {
    const isIncluded =
      mostRecentCategoryActivities.filter(
        e => e.useCaseId === categoryActivity.useCaseId,
      ).length > 0;
    if (!isIncluded) {
      mostRecentCategoryActivities.push(categoryActivity);
    }
  });
  const blockCategoryActivity = await Promise.all(
    mostRecentCategoryActivities.map(async activity => {
      return fetch(`${config.cosmosRestUrl}/txs/${activity.txHash}`)
        .then(cosmosRes => cosmosRes.json())
        .then(response => {
          const {height} = response;
          const msg = response.tx.value.msg[0].type;
          return {
            ...activity,
            blockNumber: height,
            msg,
          };
        });
    }),
  );
  res.json(blockCategoryActivity);
});

app.post('/users/:user/opted-out-use-cases', async (req, res) => {
  const {useCaseId} = req.body;
  const {user} = req.params;

  const cosmosAction = addOptedOutUseCaseToUser({
    useCaseId,
    user,
    sender: adminData.cosmosAddress,
  });

  const hash = await sendSignedMessage(cosmosAction);
  res.status(201).send();

  const {useCase} = await fetch(
    `${config.cosmosRestUrl}/permissions/use-cases/${useCaseId}`,
  ).then(x => x.json());

  trackActivity(user, {
    useCase: useCase.name,
    useCaseId,
    txHash: hash,
    status: STATUSES.OPT_OUT,
    sender: adminData.cosmosAddress,
  });
});

app.delete('/users/:user/opted-out-use-cases/:useCaseId', async (req, res) => {
  const {useCaseId, user} = req.params;

  const cosmosAction = removeOptedOutUseCaseFromUser({
    useCaseId,
    user,
    sender: adminData.cosmosAddress,
  });

  const hash = await sendSignedMessage(cosmosAction);
  res.status(201).send();

  const {useCase} = await fetch(
    `${config.cosmosRestUrl}/permissions/use-cases/${useCaseId}`,
  ).then(x => x.json());

  trackActivity(user, {
    useCase: useCase.name,
    useCaseId,
    txHash: hash,
    status: STATUSES.OPT_IN,
    sender: adminData.cosmosAddress,
  });
});

app.use('/data-lookup', dataLookup);

app.post('/webhooks/download-complete', (req, res) => {
  res.status(200).send();
  handleDownload(req);
});

app.post('/webhooks/deletion-complete', (req, res) => {
  res.status(200).send();
  handleDeletion(req);
});

app.post('/webhooks/lookup-complete', async (req, res) => {
  res.status(200).send();
  handleLookup(req);
});

export default app;
