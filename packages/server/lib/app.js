import {join} from 'path';

import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {categoryRoutes, useCaseRoutes, dataPointGroupRoutes} from './routes';
import {getCategory} from './services/use-case-categories-storage';
import {
  addItem as trackActivity,
  getItems as getActivity,
} from './services/user-activity-storage';
import {getRequests} from './services/request-storage';
import sendSignedMessage, {adminData} from './services/cosmos/send-signed-msg';
import {
  addOptedOutUseCaseToUser,
  removeOptedOutUseCaseFromUser,
  setUserIdentity,
  createRole,
  addAccountToRole,
} from './services/cosmos/msgs';
import * as config from './config';
import STATUSES from './statuses';
import dataLookup from './services/data-lookup';
import {
  handleDeletion,
  handleDownload,
  handleLookup,
} from './services/webhooks';
import initiateRequest from './services/initiate-request';
import * as webhooksProviders from './services/providers/webhooks';
import {getUser} from './helpers/user';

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

app.use('/permissions/categories', categoryRoutes);
app.use('/permissions/use-cases', useCaseRoutes);
app.use('/permissions/data-point-groups', dataPointGroupRoutes);

app.get('/users/:user/data-point-group-requests', async (req, res) => {
  const [requests, dataPointGroups, lookupData] = await Promise.all([
    getRequests(req.params.user),
    fetch(`${config.cosmosRestUrl}/permissions/data-point-groups`)
      .then(cosmosRes => cosmosRes.json())
      .then(cosmosResJson => cosmosResJson.result),
    getUser(req.params.user),
  ]);

  res.json(
    requests.map(({dataPointGroupIds, ...request}) => ({
      ...request,
      dataPointGroups: dataPointGroups.filter(({id}) =>
        dataPointGroupIds.includes(id),
      ),
      ...(request.action === ACTIONS.LOOKUP && {lookupData}),
    })),
  );
});

app.post('/users/:user/data-point-group-requests', async (req, res) => {
  const {user} = req.params;
  const {dataPointGroupIds, action} = req.body;
  await initiateRequest({userId: user, dataPointGroupIds, action});
  res.status(201).send();
});

app.get('/users/:user/opted-out-use-cases', async (req, res) => {
  const response = await fetch(
    `${config.cosmosRestUrl}/permissions/users/${req.params.user}/opted-out-use-cases`,
  )
    .then(cosmosRes => cosmosRes.json())
    .then(cosmosResJson => cosmosResJson.result)
    .then(json => (!json ? [] : json));
  res.json(response);
});

app.get('/users/:user/activity', async (req, res) => {
  const activityList = await getActivity(req.params.user);
  const activityListWithTxDetails = await Promise.all(
    activityList.map(activity =>
      fetch(`${config.cosmosRestUrl}/txs/${activity.txHash}`)
        .then(r => r.json())
        .then(j => j.result)
        .then(
          txData =>
            txData.tx && {
              ...activity,
              txDetails: {
                blockNumber: txData.height,
                msg: txData.tx.value.msg[0].type,
                params: txData.tx.value.msg[0].value,
              },
            },
        ),
    ),
  );
  return res.json(activityListWithTxDetails.filter(Boolean));
});

app.get('/users/:user/activity/category/:categoryId', async (req, res) => {
  const activityList = await getActivity(req.params.user);
  const category = await getCategory(req.params.categoryId);
  const categoryActivityList = activityList
    .filter(
      activity =>
        'useCaseId' in activity &&
        category.useCaseIds.includes(activity.useCaseId),
    )
    .sort((a, b) => b.date - a.date);

  const set = new Set();
  const mostRecentCategoryActivities = categoryActivityList.filter(
    ({useCaseId}) => {
      if (set.has(useCaseId)) {
        return false;
      }
      set.add(useCaseId);
      return true;
    },
  );

  const blockCategoryActivity = await Promise.all(
    mostRecentCategoryActivities.map(async activity => {
      return fetch(`${config.cosmosRestUrl}/txs/${activity.txHash}`)
        .then(cosmosRes => cosmosRes.json())
        .then(response => {
          if (response.error) {
            return {};
          }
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
  const {user} = req.params;

  const actions = req.body.map(useCaseId =>
    addOptedOutUseCaseToUser({
      useCaseId,
      user,
      sender: adminData.cosmosAddress,
    }),
  );

  const hash = await sendSignedMessage(actions);
  await Promise.all(
    req.body.map(async useCaseId => {
      const {useCase} = await fetch(
        `${config.cosmosRestUrl}/permissions/use-cases/${useCaseId}`,
      )
        .then(x => x.json())
        .then(j => j.result);

      await trackActivity(user, {
        useCase: useCase.name,
        useCaseId,
        txHash: hash,
        status: STATUSES.OPT_OUT,
        sender: adminData.cosmosAddress,
      });
    }),
  );
  res.status(201).send();
});

app.delete('/users/:user/opted-out-use-cases/:useCaseId', async (req, res) => {
  const {useCaseId, user} = req.params;

  const cosmosAction = removeOptedOutUseCaseFromUser({
    useCaseId,
    user,
    sender: adminData.cosmosAddress,
  });

  const hash = await sendSignedMessage(cosmosAction);
  const {useCase} = await fetch(
    `${config.cosmosRestUrl}/permissions/use-cases/${useCaseId}`,
  )
    .then(x => x.json())
    .then(j => j.result);

  await trackActivity(user, {
    useCase: useCase.name,
    useCaseId,
    txHash: hash,
    status: STATUSES.OPT_IN,
    sender: adminData.cosmosAddress,
  });
  res.status(201).send();
});

app.post('/identity', async (req, res) => {
  const {user, address, disabled} = req.body;
  const action = setUserIdentity({
    user,
    address,
    disabled,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
  res.status(201).send();
});

app.post('/rbac/roles', async (req, res) => {
  const {name, description} = req.body;
  const action = createRole({
    name,
    description,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
  res.status(201).send();
});

app.post('/rbac/roles/:role/accounts/:account', async (req, res) => {
  const {role, account} = req.params;
  const action = addAccountToRole({
    role,
    account,
    sender: adminData.cosmosAddress,
  });
  await sendSignedMessage(action);
  res.status(201).send();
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

app.get('/downloads/:file', (req, res) => {
  res.download(join('lib', './mock-data.json'), req.params.file);
});

Object.keys(webhooksProviders).forEach(webhooksProviderName => {
  const subRouter = webhooksProviders[webhooksProviderName];
  app.use(`/webhooks/${webhooksProviderName}`, subRouter);
});

export default app;
