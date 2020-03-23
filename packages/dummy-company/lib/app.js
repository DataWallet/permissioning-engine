/* eslint-disable no-console */

import {join} from 'path';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import debugConfig from 'debug';
import fetch from 'node-fetch';
import express from 'express';
import helmet from 'helmet';
import logger from 'morgan';
import jsonwebtoken from 'jsonwebtoken';
import {DOMAIN} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';
import {gmFakePrivateKey} from '@datawallet/common/utils/keys';
import {url} from './config';

const app = express();
const debug = debugConfig('dummy-company:app');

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

const post = (path, data) =>
  fetch(url + path, {
    method: 'post',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify(data),
  });

// eslint-disable-next-line no-unused-vars
const handlers = {
  download: body => {
    const {requestId, user, dataPointGroupId} = body;
    post('/webhooks/download-complete', {
      requestId,
      user,
      dataPointGroupId,
      link: `https://app.fake-company.com/downloads/${Math.random()
        .toString(36)
        .substring(7)}.zip`,
    });
  },
  delete: body => {
    const {requestId, user} = body;
    post('/webhooks/deletion-complete', {
      requestId,
      user,
    });
  },
  lookup: body => {
    const {requestId, user} = body;
    const exists = Math.random() > 0.5;
    if (exists) {
      post('/webhooks/lookup-complete', {
        requestId,
        user,
        link: `https://app.fake-company.com/downloads/${Math.random()
          .toString(36)
          .substring(7)}.zip`,
      });
    } else {
      post('/webhooks/lookup-complete', {
        requestId,
        user,
      });
    }
  },
};

app.use(express.static(join(__dirname, '..', 'static')));

app.get('/', (_, res) => res.status(200).send());

app.get('/sdk', (_, res) => {
  const URL = isDev
    ? `http://localhost:1238/ccpa-sdk.js`
    : `https://cdn.${DOMAIN}.com/ccpa-sdk.min.js`;

  fetch(URL)
    .then(response => response.buffer())
    .then(buffer => {
      res.writeHead(200, {
        'Content-Type': 'application/javascript',
      });
      res.end(buffer);
    })
    .catch(err => {
      console.error(
        '======================================================================',
      );
      console.error(err);
      console.error('Are you running the webpack watch of the SDK ???');
      console.error(
        '======================================================================',
      );
    });
});

app.post('/sign', async (req, res) => {
  const token = jsonwebtoken.sign(req.body, gmFakePrivateKey, {
    algorithm: 'RS256',
  });
  res.json(token);
});

app.post('/requests/:action', async (req, res) => {
  res.status(200).send();
  const responseTime = Math.random() * 10000;
  debug(
    `${req.params.action} request will respond in ${responseTime /
      1000} seconds`,
  );
  await new Promise(resolve => setTimeout(resolve, responseTime));
  // handlers[req.params.action](req.body);
});

export default app;
