import passport from 'passport';
import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {getAll, create} from '../models/draft';

const router = Router();
router
  .get(
    '/:companyId',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(await getAll({companyId: req.params.companyId}));
    }),
  )
  .post(
    '/',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(await create(req.body));
    }),
  );

export default router;
