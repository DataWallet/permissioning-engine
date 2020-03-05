import {Router} from 'express';
import {
  getAll,
  create,
  edit,
  deleteDataPoints,
} from '../models/data-point-groups';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';

const router = Router();
router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    res.json(await getAll({companyId: req.user.companyId}));
  })
  .post('/', async (req, res) => {
    res.json(await create({...req.body, companyId: req.user.companyId}));
  })
  .delete('/:id', async (req, res) => {
    res.json(await deleteDataPoints({id: req.params.id}));
  })
  .put('/:id', async (req, res) => {
    res.json(await edit({id: req.params.id, ...req.body}));
  });

export default router;
