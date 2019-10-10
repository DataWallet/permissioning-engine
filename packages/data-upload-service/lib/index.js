// eslint-disable-next-line import/order
import {server} from './config';

import bodyParser from 'body-parser';
import cors from 'cors';
import express from 'express';
import logger from 'morgan';
import debug from 'debug';
import errorHandler from '@datawallet/common/node/express-middleware/error-handler';
import {receiver} from '@datawallet/bus-stop';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import routes from './routes';
import * as requests from './models/requests';

const app = express();

const log = debug('data-upload-service:index');

app.use(
  logger(
    ':remote-addr :method :url :status :res[content-length] - :response-time ms',
    {
      skip: req => req.method === 'OPTIONS',
    },
  ),
);
app.use(bodyParser.json());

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
// health check
app.get('/', (_, res) => res.status(200).send());
app.use('/', routes);
app.use('*', (req, res, next) => {
  next({
    code: 404,
    message: 'Not found',
  });
});

app.use(errorHandler(log));

app.set('port', server.port);

receiver({
  serviceName: 'data-upload-service',
  handlers: {
    [TOPICS.NEW_REQUEST]: async (message, {accept, reject}) => {
      try {
        const {requestId, companyId, userId} = message.body;
        await requests.insertOne({requestId, companyId, userId});
        await accept();
      } catch (e) {
        log(e);
        await reject(e); // todo: figure out how to drop messages when rejected
      }
    },
  },
});

app.listen(app.get('port'), () => {
  log(`Server is running on port ${app.get('port')}`);
});
