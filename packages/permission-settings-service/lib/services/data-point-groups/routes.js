import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {SIGNING_SERVICE_URL} from '@datawallet/constants/urls';

const router = Router();

router.use(passport.authenticate('jwt', {session: false}));
router.get(
  '/',
  wrapRoute(async (req, res) => {
    const {companyId} = req.user;
    const response = await fetch(
      `${SIGNING_SERVICE_URL}/permissions/data-point-groups?companyId=${companyId}`,
    ).then(x => x.json());
    res.json(response);
  }),
);

export default router;
