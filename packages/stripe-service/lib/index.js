// eslint-disable-next-line import/order
import {server} from './config';

import debug from 'debug';
import createExpressApp from '@datawallet/common/node/service-base';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import routes from './routes';
import handleNewCompanyVerified from './handlers/new-company-verified';

const serviceName = 'stripe-service';
const appLog = debug(`${serviceName}:index`);

createExpressApp({
  serviceName,
  port: server.port,
  busMessagesHandlers: {
    [TOPICS.NEW_COMPANY_VERIFIED]: handleNewCompanyVerified,
  },
  middlewares: [
    function rawBodyMiddleware(req, res, next) {
      let data = '';
      req.on('data', function onData(chunk) {
        console.log('onData');
        data += chunk;
      });
      req.on('end', function onEnd() {
        console.log('onEnd');
        req.rawBody = data;
        next();
      });
    },
  ],
})
  .then(app => {
    app.use('/', routes);
  })
  .catch(err => {
    appLog(err.message);
    process.exit(1);
  });
