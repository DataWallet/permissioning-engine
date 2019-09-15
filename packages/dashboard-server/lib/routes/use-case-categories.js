import passport from 'passport';
import {Router} from 'express';
import {
  getAll,
  create,
  edit,
  deleteCategory,
} from '../models/use-case-category';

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
      res.json(await create({...req.body}));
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
  );

export default router;
