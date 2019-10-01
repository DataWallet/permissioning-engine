import passport from 'passport';
import {Router} from 'express';
import {getAllByCompanyId, edit} from '../models/data-display-order';
import {findByUserId} from '../models/company';

const router = Router();
router
  .get(
    '/',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      const company = await findByUserId(req.user);
      res.json(await getAllByCompanyId(company.id));
    },
  )
  .put(
    '/',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      const company = await findByUserId(req.user);
      res.json(
        await edit({
          ...req.body,
          companyId: company.id,
        }),
      );
    },
  );

export default router;
