import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import {
  get,
  getAll,
  create,
  edit,
  deleteDataSource,
} from '../models/data-sources';

const router = Router();
router
  .use(jwtAuthenticate)
  .get(
    '/',
    wrapRoute(async (req, res) => {
      res.json(await getAll({companyId: req.user.companyId}));
    }),
  )
  .get(
    '/:id',
    wrapRoute(async (req, res) => {
      res.json(await get(req.params.id));
    }),
  )
  .post(
    '/',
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
    wrapRoute(async (req, res) => {
      res.json(await deleteDataSource({id: req.params.id}));
    }),
  )
  .put(
    '/:id',
    wrapRoute(async (req, res) => {
      res.json(await edit({id: req.params.id, ...req.body}));
    }),
  );

export default router;
