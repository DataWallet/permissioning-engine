import passport from 'passport';
import {Router} from 'express';
import {getAll} from '../models/draft';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

const router = Router();
router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  wrapRoute(async (req, res) => {
    res.json(await getAll());
  }),
);

export default router;
