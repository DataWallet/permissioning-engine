import {resolve, join} from 'path';

import debugConfig from 'debug';
import {Router} from 'express';
import jsonwebtoken from 'jsonwebtoken';

import {
  NO_ACCOUNT_FRONT_END_URL as frontendURL,
  FRONT_END_URL as permissionSettingsFrontendURL,
} from '@datawallet/constants/urls';
import createExpressApp from '@datawallet/common/node/service-base';
import {gmFakePrivateKey} from '@datawallet/common/utils/keys';
import TOPICS from '@datawallet/bus-stop/lib/topics';

import {port, postgresSchema} from './config';
import requestService from './services/request';
import retrieveService from './services/retrieve';
import confirmService from './services/confirm';
import verifyService from './services/verify';
import removeService from './services/remove';
import {getUser as getRequest} from './models/user';
import sendEmail from './helpers/email';
import {dataEmail, noDataEmail} from './helpers/templates';

const serviceName = 'request-service';
const log = debugConfig(`${serviceName}:index`);

createExpressApp({
  serviceName,
  port,
  postgres: {
    migrationsDir: resolve(join(__dirname, 'database', 'migrations')),
    schemaName: postgresSchema,
  },
  frontendURL,

  busMessagesHandlers: {
    [TOPICS.COSMOS_UPDATE_REQUEST_STATUS_OK]: async (message, {accept}) => {
      const {downloadURL, requestId} = message.body;
      const request = await getRequest(requestId);
      const email = request.emails[0].id;
      await sendEmail({
        to: email,
        subject: 'Your data lookup',
        body: downloadURL
          ? await dataEmail(
              `${permissionSettingsFrontendURL}/requests/${
                request.id
              }?id_token=${jsonwebtoken.sign(
                {
                  sub: request.id,
                  iss: request.companyId,
                  email,
                  iat: Date.now(),
                },
                gmFakePrivateKey,
                {
                  algorithm: 'RS256',
                },
              )}`,
              request.date,
              request.companyId,
            )
          : await noDataEmail(request.date, request.companyId),
      });
      accept();
    },
  },
})
  .then(app => {
    const router = Router();

    router.post('/request', requestService);
    router.get('/retrieve', retrieveService);
    router.post('/confirm', confirmService);
    router.get('/confirm', confirmService);
    router.post('/verify', verifyService);
    router.post('/remove', removeService);

    app.use('/data-lookup', router);
  })
  .catch(e => {
    log(e);
    process.exit(1);
  });
