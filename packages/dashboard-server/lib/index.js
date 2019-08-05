// eslint-disable-next-line import/order
import {server} from './config';

import express from 'express';
import logger from 'morgan';
import cors from 'cors';
import bodyParser from 'body-parser';
import passport from 'passport';

import * as strategies from './strategies';
import * as routes from './routes';

const app = express();
app.use(logger('dev'));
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
  console.info(`Server is running on port ${app.get('port')}`);
});
