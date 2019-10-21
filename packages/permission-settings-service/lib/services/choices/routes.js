import {Router} from 'express';
import debugFactory from 'debug';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import TOPICS from '@datawallet/bus-stop/lib/topics';
import {newUserChoiceChange} from '@datawallet/bus-stop/lib/messages/usecase';

import fetch from '../reading-service-fetch';

const debug = debugFactory('server:choices');

const router = Router();

// const STATUSES = {
//   OPT_IN: 'resumed',
//   OPT_OUT: 'paused',
// };

router.use(passport.authenticate('jwt', {session: false}));

router.get(
  '/:user/choices',
  wrapRoute(async (req, res) => {
    const {companyId} = req.user;
    let choices = [];
    try {
      const response = await fetch(
        `permissions/users/${req.params.user}/choices`,
        {companyId},
      );
      if (response.choices) {
        // eslint-disable-next-line prefer-destructuring
        choices = response.choices;
      }
    } catch (e) {
      debug(e);
    }
    res.json(choices);
  }),
);

router.post(
  '/:userId/opt-out-from-use-case',
  passport.authenticate('jwt', {session: false}),
  wrapRoute(async (req, res) => {
    const {userId} = req.params;
    const {useCaseId} = req.body;
    await send(newUserChoiceChange({userId, useCaseId, optIn: false}));
    res.status(201).send();
  }),
);

router.post(
  '/:userId/opt-in-to-use-case',
  passport.authenticate('jwt', {session: false}),
  wrapRoute(async (req, res) => {
    const {userId} = req.params;
    const {useCaseId} = req.body;
    await send(newUserChoiceChange({userId, useCaseId, optIn: true}));
    res.status(201).send();
  }),
);

export default router;
