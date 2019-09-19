import {join} from 'path';

import bodyParser from 'body-parser';
import debugConfig from 'debug';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';
import {isProduction} from '@datawallet/constants/environment';
import {ACTIONS} from '@datawallet/constants/cosmos';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {categoryRoutes, useCaseRoutes, dataPointGroupRoutes} from './routes';
import {getCategory} from './services/use-case-categories-storage';
import {
  addItem as trackActivity,
  getItems as getActivity,
} from './services/user-activity-storage';
import {getRequests} from './services/request-storage';
import sendSignedMessage, {adminData} from './services/cosmos/send-signed-msg';
import {
  optInToUseCase,
  optOutFromUseCase,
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
import cosmosFetch from './helpers/cosmos';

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

app.use('/permissions/categories', categoryRoutes);
app.use('/permissions/use-cases', useCaseRoutes);
app.use('/permissions/data-point-groups', dataPointGroupRoutes);

app.get(
  '/users/:user/data-point-group-requests',
  wrapRoute(async (req, res) => {
    const [requests, dataPointGroups, lookupData] = await Promise.all([
      getRequests(req.params.user),
      cosmosFetch(`permissions/data-point-groups`),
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
  }),
);

app.post(
  '/users/:user/data-point-group-requests',
  wrapRoute(async (req, res) => {
    const {user} = req.params;
    const {dataPointGroupIds, action} = req.body;
    await initiateRequest({userId: user, dataPointGroupIds, action});
    res.status(201).send();
  }),
);

app.get(
  '/users/:user/choices',
  wrapRoute(async (req, res) => {
    let choices = [];
    try {
      const response = await cosmosFetch(
        `permissions/users/${req.params.user}/choices`,
      );
      if (response.choices) {
        choices = response.choices;
      }
    } catch (e) {
      debug(e);
    }
    res.json(choices);
  }),
);

app.get(
  '/users/:user/activity',
  wrapRoute(async (req, res) => {
    const activityList = await getActivity(req.params.user);
    const activityListWithTxDetails = await Promise.all(
      activityList.map(activity =>
        fetch(`${config.cosmosRestUrl}/txs/${activity.txHash}`)
          .then(r => r.json())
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
  }),
);

app.get(
  '/users/:user/activity/category/:categoryId',
  wrapRoute(async (req, res) => {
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
  }),
);

app.post(
  '/users/:user/opt-out-from-use-cases',
  wrapRoute(async (req, res) => {
    const {user} = req.params;
    const actions = req.body.map(useCaseId =>
      optOutFromUseCase({
        user,
        useCaseId,
        sender: adminData.cosmosAddress,
      }),
    );
    const hash = await sendSignedMessage(actions);
    await Promise.all(
      req.body.map(async useCaseId => {
        const {useCase} = await cosmosFetch(
          `permissions/use-cases/${useCaseId}`,
        );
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
  }),
);

app.post(
  '/users/:user/opt-in-to-use-cases',
  wrapRoute(async (req, res) => {
    const {user} = req.params;
    const actions = req.body.map(useCaseId =>
      optInToUseCase({
        user,
        useCaseId,
        sender: adminData.cosmosAddress,
      }),
    );
    const hash = await sendSignedMessage(actions);
    await Promise.all(
      req.body.map(async useCaseId => {
        const {useCase} = await cosmosFetch(
          `permissions/use-cases/${useCaseId}`,
        );
        await trackActivity(user, {
          useCase: useCase.name,
          useCaseId,
          txHash: hash,
          status: STATUSES.OPT_IN,
          sender: adminData.cosmosAddress,
        });
      }),
    );
    res.status(201).send();
  }),
);

app.post(
  '/identity',
  wrapRoute(async (req, res) => {
    const {user, address, disabled} = req.body;
    const action = setUserIdentity({
      user,
      address,
      disabled,
      sender: adminData.cosmosAddress,
    });
    await sendSignedMessage(action);
    res.status(201).send();
  }),
);

app.post(
  '/rbac/roles',
  wrapRoute(async (req, res) => {
    const {name, description} = req.body;
    const action = createRole({
      name,
      description,
      sender: adminData.cosmosAddress,
    });
    await sendSignedMessage(action);
    res.status(201).send();
  }),
);

app.post(
  '/rbac/roles/:role/accounts/:account',
  wrapRoute(async (req, res) => {
    const {role, account} = req.params;
    const action = addAccountToRole({
      role,
      account,
      sender: adminData.cosmosAddress,
    });
    await sendSignedMessage(action);
    res.status(201).send();
  }),
);

app.use('/data-lookup', dataLookup);

app.post('/webhooks/download-complete', (req, res) => {
  res.status(200).send();
  handleDownload(req);
});

app.post('/webhooks/deletion-complete', (req, res) => {
  res.status(200).send();
  handleDeletion(req);
});

app.post('/webhooks/lookup-complete', (req, res) => {
  res.status(200).send();
  handleLookup(req);
});

app.get('/downloads/:file', (req, res) => {
  res.download(join('lib', './mock-data.json'), req.params.file);
});

Object.keys(webhooksProviders).forEach(webhooksProviderName => {
  const subRouter = webhooksProviders[webhooksProviderName];
  app.use(`/webhooks/${webhooksProviderName}`, wrapRoute(subRouter));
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
