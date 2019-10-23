import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import {newUserChoiceChange} from '@datawallet/bus-stop/lib/messages/usecase';

import fetch from '../reading-service-fetch';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))
  .get(
    '/:user/choices',
    wrapRoute(async (req, res) => {
      const {companyId} = req.user;
      const choices = await fetch(`users/${req.params.user}/choices`, {
        companyId,
      });
      res.json(choices);
    }),
  )
  .post(
    '/:userId/opt-out-from-use-cases',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {userId} = req.params;
      const {companyId} = req.user;
      const useCaseIds = req.body;
      await Promise.all(
        useCaseIds.map(useCaseId =>
          send(
            newUserChoiceChange({userId, companyId, useCaseId, optIn: false}),
          ),
        ),
      );
      res.status(201).send();
    }),
  )
  .post(
    '/:userId/opt-in-to-use-cases',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {userId} = req.params;
      const {companyId} = req.user;
      const useCaseIds = req.body;
      await Promise.all(
        useCaseIds.map(useCaseId =>
          send(
            newUserChoiceChange({userId, companyId, useCaseId, optIn: true}),
          ),
        ),
      );
      res.status(201).send();
    }),
  );

export default router;
