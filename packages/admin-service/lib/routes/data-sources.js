import passport from 'passport';
import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {
  get,
  getAll,
  create,
  edit,
  deleteDataSource,
} from '../models/data-sources';

const router = Router();
router
  .get(
    '/',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(await getAll({companyId: req.user.companyId}));
    }),
  )
  .get(
    '/:id',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(await get(req.params.id));
    }),
  )
  .post(
    '/',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(
        await create({
          ...req.body,
          companyId: req.user.companyId,
        }),
      );
    }),
  )
  .delete(
    '/:id',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(await deleteDataSource({id: req.params.id}));
    }),
  )
  .put(
    '/:id',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(await edit({id: req.params.id, ...req.body}));
    }),
  );

export default router;
