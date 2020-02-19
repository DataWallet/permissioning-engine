import {Router} from 'express';
import passport from 'passport';
import Subscription from '../models/subscription';

const router = Router();

router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const {companyId} = req.user;
    res.json(await Subscription.findByCompanyId({companyId}));
  },
);

export default router;
