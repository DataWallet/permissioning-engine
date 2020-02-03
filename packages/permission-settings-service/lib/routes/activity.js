import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {getUserActivity} from '../services/activity';

const router = Router();

router.use(passport.authenticate('jwt', {session: false})).get(
  '/:user',
  wrapRoute(async (req, res) => {
    const userId = req.params.user;

    const json = await getUserActivity({userId});

    return res.json(json);
  }),
);

export default router;
