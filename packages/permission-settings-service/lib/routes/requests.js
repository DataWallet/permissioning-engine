import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {getRequests, createRequestAndCosmosAction} from '../services/requests';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))
  .get(
    '/:user',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {userId} = req.user;

      const requests = await getRequests({userId});

      res.json(requests);
    }),
  )
  .post(
    '/:user',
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
  );

export default router;
