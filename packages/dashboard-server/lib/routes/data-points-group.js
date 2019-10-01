import passport from 'passport';
import {Router} from 'express';
import {
  getAll,
  create,
  edit,
  deleteDataPoints,
} from '../models/data-points-group';
import {findByUserId} from '../models/company';

const router = Router();
router
  .get(
    '/',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await getAll());
    },
  )
  .post(
    '/',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      const company = await findByUserId(req.user);
      res.json(
        await create({
          ...req.body,
          companyId: company.id,
        }),
      );
    },
  )
  .delete(
    '/:id',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await deleteDataPoints({id: req.params.id}));
    },
  )
  .put(
    '/:id',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await edit({id: req.params.id, ...req.body}));
    },
  );

export default router;
