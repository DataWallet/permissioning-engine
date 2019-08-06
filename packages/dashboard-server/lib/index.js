// eslint-disable-next-line import/order
import {server} from './config';

import bodyParser from 'body-parser';
import cors from 'cors';
import express from 'express';
import expressPino from 'express-pino-logger';
import passport from 'passport';

import logger from './logger';
import * as strategies from './strategies';
import * as routes from './routes';

const expressLogger = expressPino({logger});

const app = express();

app.use(expressLogger);
app.use(bodyParser.json());
app.use(passport.initialize());

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

Object.keys(strategies).forEach(strategyName => {
  passport.use(strategyName, strategies[strategyName]);
});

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

app.listen(app.get('port'), () => {
  logger.info(`Server is running on port ${app.get('port')}`);
});
