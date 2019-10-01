import passport from 'passport';
import {Router} from 'express';
import {
  getAll,
  create,
  edit,
  editUseCasesDisplayOrder,
  deleteCategory,
} from '../models/use-case-category';
import {
  get as getUseCase,
  getAllByCategory,
  create as createUseCase,
  edit as editUseCase,
  deleteUseCase,
} from '../models/use-case';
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
      res.json(await deleteCategory({id: req.params.id}));
    },
  )
  .put(
    '/:id',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await edit({id: req.params.id, ...req.body}));
    },
  )
  .put(
    '/use_case_display_order/:id',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(
        await editUseCasesDisplayOrder({id: req.params.id, ...req.body}),
      );
    },
  )
  .get(
    '/:useCaseCategoryId/use_cases',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      const {useCaseCategoryId} = req.params;
      res.json(await getAllByCategory(useCaseCategoryId));
    },
  )
  .get(
    '/:useCaseCategoryId/use_cases/:id',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      const {id} = req.params;
      res.json(await getUseCase(id));
    },
  )
  .post(
    '/:useCaseCategoryId/use_cases',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await createUseCase(req.body));
    },
  )
  .delete(
    '/:useCaseCategoryId/use_cases/:id',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await deleteUseCase({id: req.params.id}));
    },
  )
  .put(
    '/:useCaseCategoryId/use_cases/:id',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await editUseCase({id: req.params.id, ...req.body}));
    },
  );

export default router;
