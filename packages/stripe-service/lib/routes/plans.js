import {Router} from 'express';
import passport from 'passport';
import Plan from '../models/plan';

const router = Router();

router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const plans = await Plan.getAll();
    res.json(plans);
  },
);

export default router;
