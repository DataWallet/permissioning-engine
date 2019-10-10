import passport from 'passport';
import {Router} from 'express';
import {getAllByCompanyId, edit} from '../models/data-display-order';

const router = Router();
router
  .get(
    '/',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await getAllByCompanyId(req.user.companyId));
    },
  )
  .put(
    '/',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(
        await edit({
          ...req.body,
          companyId: req.user.companyId,
        }),
      );
    },
  );

export default router;
