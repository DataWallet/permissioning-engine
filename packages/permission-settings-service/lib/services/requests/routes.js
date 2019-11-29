import {Router} from 'express';
import passport from 'passport';

import {send} from '@datawallet/bus-stop/lib';
import {NewRequest} from '@datawallet/bus-stop/lib/messages/request';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {createRequest /* , getRequests */} from './models/request';
// import {SIGNING_SERVICE_URL} from '../../config';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))

  .get(
    '/:user/data-point-group-requests',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      // const {userId, companyId} = req.user;

      // const [requests, dataPointGroups] = await Promise.all([
      //   getRequests(userId),
      //   fetch(
      //     `${SIGNING_SERVICE_URL}/data-point-groups?companyId=${companyId}`,
      //   ).then(x => x.json()),
      // ]);

      // res.json(
      //   requests.map(({dataPointGroupIds, ...request}) => ({
      //     ...request,
      //     dataPointGroups: dataPointGroups.filter(({id}) =>
      //       dataPointGroupIds.includes(id),
      //     ),
      //   })),
      // );
      res.json([]);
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

      await send(
        NewRequest.serialize({
          userId,
          companyId,
          requestId: request.id,
          type: action,
          payload: {
            dataPointGroupIds,
          },
          correlationId: req.traceId,
        }),
      );

      res.status(201).send();
    }),
  );

export default router;
