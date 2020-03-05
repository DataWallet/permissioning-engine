import {Router} from 'express';
import {get, getAll, create, edit, deleteUseCase} from '../models/use-case';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';

const router = Router();
router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    res.json(await getAll({companyId: req.user.companyId}));
  })
  .get('/:id', async (req, res) => {
    const {id} = req.params;
    res.json(await get(id));
  })
  .post('/', async (req, res) => {
    res.json(await create({...req.body, companyId: req.user.companyId}));
  })
  .delete('/:id', async (req, res) => {
    res.json(await deleteUseCase({id: req.params.id}));
  })
  .put('/:id', async (req, res) => {
    res.json(await edit({id: req.params.id, ...req.body}));
  });

export default router;
