import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import fetch from '../reading-service-fetch';

const router = Router();

router
  // .use(passport.authenticate('jwt', {session: false}))
  .get(
    '/',
    wrapRoute(async (req, res) => {
      const {companyId} = req.user;
      const response = await fetch('permissions/use-cases', {companyId});
      res.json(response);
    }),
  )
  .get(
    '/:useCaseId',
    wrapRoute(async (req, res) => {
      const {companyId} = req.user;
      const response = await fetch(
        `permissions/use-cases/${req.params.useCaseId}`,
        {companyId},
      );
      res.json(response);
    }),
  )
  .get(
    '/:useCaseId/opted-out-users',
    wrapRoute(async (req, res) => {
      const {companyId} = req.user;
      const users = await fetch(
        `permissions/use-cases/${req.params.useCaseId}/opted-out-users`,
        {companyId},
      );
      res.json(users);
    }),
  )
  .get(
    '/:useCaseId/opted-in-users',
    wrapRoute(async (req, res) => {
      const {companyId} = req.user;
      const users = await fetch(
        `permissions/use-cases/${req.params.useCaseId}/opted-in-users`,
        {companyId},
      );
      res.json(users);
    }),
  );

export default router;
