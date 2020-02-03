import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {getBusinessCategoriesForUser} from '../services/business-categories';

const router = Router();

router.use(passport.authenticate('jwt', {session: false})).get(
  '/',
  wrapRoute(async (req, res) => {
    const {companyId, userId} = req.user;

    const json = await getBusinessCategoriesForUser({userId, companyId});

    res.json(json);
  }),
);

export default router;
