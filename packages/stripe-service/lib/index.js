// eslint-disable-next-line import/order
import {server, postgresSchema} from './config';

import {resolve} from 'path';
import debug from 'debug';
import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import {setDebugNamespace} from '@datawallet/common/node/postgres/query';
import jwt from './strategies/jwt';
import handleNewCompanyVerified from './handlers/new-company-verified';
import * as routes from './routes';

const serviceName = 'stripe-service';
const appLog = debug(`${serviceName}:index`);
setDebugNamespace(serviceName);

createExpressApp({
  serviceName,
  frontendURL: server.frontendURL,
  port: server.port,
  postgres: {
    migrationsDir: resolve('migrations'),
    schemaName: postgresSchema,
  },
  busMessagesHandlers: {
    [TOPICS.NEW_COMPANY_VERIFIED]: handleNewCompanyVerified,
  },
  passportStrategies: {
    jwt,
  },
  middlewares: [
    // bodyParser.json({strict: false, limit: '1mb'}),
    function rawBodyMiddleware(req, res, next) {
      let data = '';
      req.on('data', function onData(chunk) {
        data += chunk;
      });
      req.on('end', function onEnd() {
        req.rawBody = data;
        if (req.get('Content-Type') === 'application/json' && data.length > 0) {
          req.body = JSON.parse(data);
        }
        next();
      });
    },
  ],
})
  .then(app => {
    Object.keys(routes).forEach(routeName => {
      app.use(`/${routeName}`, routes[routeName]);
    });
  })
  .catch(err => {
    appLog(err);
    process.exit(1);
  });
