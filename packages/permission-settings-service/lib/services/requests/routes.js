import {Router} from 'express';
import passport from 'passport';

import {send} from '@datawallet/bus-stop/lib';
import {newRequest} from '@datawallet/bus-stop/lib/messages/request';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {createRequest} from './models/request';
import {SIGNING_SERVICE_URL} from '../../config';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))

  .get(
    '/:user/data-point-group-requests',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {userId, companyId} = req.user;

      const [requests, dataPointGroups] = await Promise.all([
        fetch(
          `${SIGNING_SERVICE_URL}/users/${userId}/data-point-group-requests?companyId=${companyId}`,
        ).then(x => x.json()),
        fetch(
          `${SIGNING_SERVICE_URL}/data-point-groups?companyId=${companyId}`,
        ).then(x => x.json()),
      ]);

      const {dataPointGroupRequests} = requests;

      res.json(
        dataPointGroupRequests.map(({dataPointGroupIds, ...request}) => ({
          ...request,
          dataPointGroups: dataPointGroups.filter(({id}) =>
            dataPointGroupIds.includes(id),
          ),
        })),
      );
    }),
  )
  .post(
    '/:user/data-point-group-requests',
    wrapRoute(async (req, res) => {
      const {user} = req.params;
      const {companyId} = req.user;
      const {dataPointGroupIds, action} = req.body;

      const request = await createRequest({
        userId: user,
        action,
        dataPointGroupIds,
      });

      await send(
        newRequest({
          userId: user,
          companyId,
          requestId: request.id,
          type: action,
          payload: {
            dataPointGroupIds,
          },
        }),
      );

      res.status(201).send();
    }),
  );

export default router;
