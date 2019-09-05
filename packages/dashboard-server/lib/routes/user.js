import passport from 'passport';
import {Router} from 'express';
import {findSafeUser} from '../models/user';

const router = Router();
router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(await findSafeUser({id: req.user}));
  },
);

export default router;
