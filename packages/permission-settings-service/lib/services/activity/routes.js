import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {getRequests} from '../requests/models/request';
import {getChoicesByUserId} from '../choices/models/choice';

const router = Router();

router.use(passport.authenticate('jwt', {session: false}));

router.get(
  '/:user/activity',
  wrapRoute(async (req, res) => {
    const [requests, choices] = await Promise.all([
      getRequests({userId: req.params.user}),
      getChoicesByUserId({userId: req.params.user}),
    ]);

    return res.json(
      []
        .concat(
          requests.map(x => ({
            ...x,
            date: x.requestedTs,
          })),
          choices.map(x => ({
            ...x,
            date: x.createdAt,
            status: x.isOptedIn ? 'resumed' : 'paused',
          })),
        )
        .sort((a, b) => {
          return a.date - b.date;
        }),
    );
  }),
);

export default router;
