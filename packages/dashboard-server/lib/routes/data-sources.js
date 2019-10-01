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
import {findByUserId} from '../models/company';

const router = Router();
router
  .get(
    '/',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      res.json(await getAll());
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
      const company = await findByUserId(req.user);
      res.json(
        await create({
          ...req.body,
          companyId: company.id,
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
