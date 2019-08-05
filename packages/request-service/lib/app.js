import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';

import requestService from './services/request';
import confirmService from './services/confirm';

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

app.post('/request', requestService);
app.post('/confirm', confirmService);

export default app;
