import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {THIRD_PARTY_TYPES} from '@datawallet/constants/ccpa';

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
        type: THIRD_PARTY_TYPES.BUYERS,
      }),
      getBusinessCategories({
        companyId,
        userId,
        type: THIRD_PARTY_TYPES.SHARES,
      }),
    ]);
    res.json({
      sale,
      share,
    });
  }),
);

export default router;
