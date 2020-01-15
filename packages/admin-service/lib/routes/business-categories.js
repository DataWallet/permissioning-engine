import passport from 'passport';
import {Router} from 'express';
import {getAllByCompanyId} from '../models/businsess-categories';

const router = Router();
router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(await getAllByCompanyId(req.user.companyId));
  },
);

export default router;
