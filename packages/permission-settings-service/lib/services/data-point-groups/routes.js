import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {getAll} from './models/data-point-group';

const router = Router();

router.use(passport.authenticate('jwt', {session: false}));
router.get(
  '/',
  wrapRoute(async (req, res) => {
    const {companyId} = req.user;
    const response = await getAll(companyId);
    res.json(response);
  }),
);

export default router;
