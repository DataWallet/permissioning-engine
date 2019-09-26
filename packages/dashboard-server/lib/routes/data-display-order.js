import passport from 'passport';
import {Router} from 'express';
import {getAll, edit, create} from '../models/data-display-order';

const router = Router();
router
  .get(
    '/',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await getAll());
    },
  )
  .put(
    '/',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await edit(req.body));
    },
  )
  .post(
    '/',
    passport.authenticate('jwt', {session: false}),
    async (req, res) => {
      res.json(await create(req.body));
    },
  );

export default router;
