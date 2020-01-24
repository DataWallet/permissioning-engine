import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {getAllByUserId as getBusinessCategories} from './models/business-category';

const router = Router();

router.use(passport.authenticate('jwt', {session: false})).get(
  '/',
  wrapRoute(async (req, res) => {
    const {companyId, userId} = req.user;
    const [sale, share] = await Promise.all([
      getBusinessCategories({
        companyId,
        userId,
        type: 'buyers',
      }),
      getBusinessCategories({
        companyId,
        userId,
        type: 'shares',
      }),
    ]);
    res.json({
      sale,
      share,
    });
  }),
);

export default router;
