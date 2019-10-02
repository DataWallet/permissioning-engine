import {join} from 'path';
import bodyParser from 'body-parser';
import debugConfig from 'debug';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';
import {isProduction} from '@datawallet/constants/environment';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import passport from 'passport';
import {
  categoryRoutes,
  useCaseRoutes,
  dataPointGroupRoutes,
  userRoutes,
  rbacRoutes,
} from './routes';
import dataLookup from './services/data-lookup';
import {
  handleDeletion,
  handleDownload,
  handleLookup,
} from './services/webhooks';
import * as webhooksProviders from './services/providers/webhooks';
import * as strategies from './strategies';

const debug = debugConfig('server:app');
const app = express();

app.use(logger('tiny'));
app.use(helmet());
app.set('trust proxy', true); // for nginx + cloudflare
app.use(bodyParser.json());
app.use(cookieParser());
app.use(passport.initialize());

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

Object.keys(strategies).forEach(strategyName => {
  passport.use(strategyName, strategies[strategyName]);
});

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
app.use('/users', userRoutes);
app.use('/rbac', rbacRoutes);
app.use('/identity', rbacRoutes);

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
