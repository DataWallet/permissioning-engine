import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import fetch from '../reading-service-fetch';

const router = Router();

router.use(passport.authenticate('jwt', {session: false}));
router.get(
  '/',
  wrapRoute(async (req, res) => {
    const {companyId} = req.user;
    const response = await fetch(`data-point-groups`, {
      companyId,
    });
    res.json(response.map(dpg => dpg.dataPointGroup));
  }),
);

export default router;
