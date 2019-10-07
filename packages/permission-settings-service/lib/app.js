import bodyParser from 'body-parser';
import debugConfig from 'debug';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';
import {isProduction} from '@datawallet/constants/environment';
import activityRoutes from './services/activity/routes';
import choicesRoutes from './services/choices/routes';
import dataPointGroupsRoutes from './services/data-point-groups/routes';
import useCaseCategoriesRoutes from './services/use-case-categories/routes';
import useCaseRoutes from './services/use-cases/routes';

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

app.use('/permissions/categories', useCaseCategoriesRoutes);
app.use('/permissions/data-point-groups', dataPointGroupsRoutes);
app.use('/permissions/use-cases', useCaseRoutes);

// TODO don't mount these under /users
app.use('/users', activityRoutes);
app.use('/users', choicesRoutes);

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
