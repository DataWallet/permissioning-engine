import {Router} from 'express';
import passport from 'passport';

import {send} from '@datawallet/bus-stop/lib';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {createRequest, getRequests} from './models/request';
import {getPublicIds} from '../use-cases/models/data-point-group';
// import {SIGNING_SERVICE_URL} from '../../config';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))

  .get(
    '/:user/data-point-group-requests',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {userId} = req.user;
      const requests = await getRequests(userId);
      res.json(requests);
    }),
  )
  .post(
    '/:user/data-point-group-requests',
    wrapRoute(async (req, res) => {
      const {user: userId} = req.params;
      const {companyId} = req.user;
      const {dataPointGroupIds, action} = req.body;

      const request = await createRequest({
        userId,
        action,
        dataPointGroupIds,
      });

      const publicIds = await getPublicIds(dataPointGroupIds);

      await send(
        NewRequest.serialize({
          userId,
          companyId,
          requestId: request.id,
          type: action,
          payload: {
            dataPointGroupIds: publicIds,
          },
          correlationId: req.traceId,
        }),
      );

      res.status(201).send();
    }),
  );

export default router;
