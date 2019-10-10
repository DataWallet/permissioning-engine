// eslint-disable-next-line import/order
import {server} from './config';

import bodyParser from 'body-parser';
import jsonwebtoken from 'jsonwebtoken';
import cors from 'cors';
import express from 'express';
import logger from 'morgan';
import debug from 'debug';
import passport from 'passport';
import session from 'express-session';
import pgSession from 'connect-pg-simple';

import {pool} from '@datawallet/common/node/postgres/query';
import {receiver} from '@datawallet/bus-stop';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import * as routes from './routes';
import * as strategies from './strategies';
import {openTicket} from './providers/trello';

const app = express();

const log = debug('dashboard-server:index');

logger.token('user', req =>
  typeof req.user === 'object' && req.user
    ? req.user.id
    : ((req.session && jsonwebtoken.decode(req.session.token)) || {}).sub ||
      'anonymous',
);
app.use(
  logger(
    '[:user] :remote-addr :method :url :status :res[content-length] - :response-time ms',
    {
      skip: req => req.method === 'OPTIONS',
    },
  ),
);
app.use(bodyParser.json());
app.use(passport.initialize());

const PGSessionStore = pgSession(session);
app.use(
  session({
    secret: server.sessionSecret,
    resave: false,
    saveUninitialized: false,
    unset: 'destroy',
    store: new PGSessionStore({
      pool,
      schemaName: 'dashboard',
      tableName: 'user_sessions',
    }),
  }),
);

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

Object.keys(strategies).forEach(strategyName => {
  passport.use(strategyName, strategies[strategyName]);
});
app.get('/', (req, res) => res.status(200).send());

app.use(
  cors({
    origin: server.frontendURL,
  }),
);
app.options(
  '*',
  cors({
    origin: server.frontendURL,
  }),
);
Object.keys(routes).forEach(routeName => {
  app.use(`/${routeName}`, routes[routeName]);
});
app.set('port', server.port);

receiver({
  serviceName: 'admin-service',
  handlers: {
    [TOPICS.NEW_REQUEST]: async (message, {accept, reject}) => {
      try {
        const {requestId, userId, companyId, type, payload} = message.body;
        await openTicket({
          action: type,
          requestId,
          userId,
          companyId,
          dataPoints: payload && payload.dataPointGroupIds, // todo names instead,
          lookupData: payload && payload.lookupData,
        });
        accept();
      } catch (e) {
        log(e);
        reject();
      }
    },
  },
});

app.listen(app.get('port'), () => {
  log(`Server is running on port ${app.get('port')}`);
});
