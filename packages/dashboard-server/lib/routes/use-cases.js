import passport from 'passport';
import {Router} from 'express';
import {
  get,
  getAllByCategory,
  create,
  edit,
  deleteUseCase,
} from '../models/use-case';
import {findByUserId} from '../models/company';

const router = Router();
router
  .get(
    '/use_case_categories/:useCaseCategoryId/use_cases',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      const {useCaseCategoryId} = req.params;
      res.json(await getAllByCategory(useCaseCategoryId));
    },
  )
  .get(
    '/:id',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      const {id} = req.params;
      res.json(await get(id));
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
      res.json(await deleteUseCase({id: req.params.id}));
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
