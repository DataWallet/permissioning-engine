import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';

import requestService from './services/request';
import retrieveService from './services/retrieve';
import confirmService from './services/confirm';
import verifyService from './services/verify';
import removeService from './services/remove';
import dataService from './services/data';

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
app.get('/retrieve', retrieveService);
app.post('/confirm', confirmService);
app.get('/confirm', confirmService);
app.post('/verify', verifyService);
app.post('/remove', removeService);

// @TODO When does this get called ???
app.post('/data', dataService);

export default app;
