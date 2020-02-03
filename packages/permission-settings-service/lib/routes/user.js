import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {getPrivateKey, handleUserLogin} from '../services/user';
import {getUserActivity} from '../services/activity';
import {getRequests, createRequestAndCosmosAction} from '../services/requests';

import choicesRouter from './choices';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))
  .post(
    '/login',
    wrapRoute(async (req, res) => {
      const {
        user: {userId, companyId, email},
        traceId,
      } = req;

      const user = await handleUserLogin({
        userId,
        companyId,
        email,
        traceId,
      });

      res.json(user);
    }),
  )
  .get(
    '/private_key',
    wrapRoute(async (req, res) => {
      const {userId} = req.user;

      const privKey = await getPrivateKey({userId});

      res.json(privKey);
    }),
  )
  .get(
    '/:user/activity',
    wrapRoute(async (req, res) => {
      const userId = req.params.user;

      const json = await getUserActivity({userId});

      return res.json(json);
    }),
  )
  .get(
    '/:user/data-point-group-requests',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {userId} = req.user;

      const requests = await getRequests({userId});

      res.json(requests);
    }),
  )
  .post(
    '/:user/data-point-group-requests',
    wrapRoute(async (req, res) => {
      const {user: userId} = req.params;
      const {companyId} = req.user;
      const {dataPointGroupIds, action} = req.body;

      await createRequestAndCosmosAction({
        traceId: req.traceId,
        userId,
        companyId,
        dataPointGroupIds,
        action,
      });

      res.status(201).send();
    }),
  )
  .use(choicesRouter);

export default router;
