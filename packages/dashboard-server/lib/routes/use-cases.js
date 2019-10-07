import {Router} from 'express';
import {
  get,
  getAllByCategory,
  create,
  edit,
  deleteUseCase,
} from '../models/use-case';
import jwtAuthenticate from '../utils/jwt-authenticate';

const router = Router();
router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    const {useCaseCategoryId} = req.query;
    res.json(await getAllByCategory(useCaseCategoryId));
  })
  .get('/:id', async (req, res) => {
    const {id} = req.params;
    res.json(await get(id));
  })
  .post('/', async (req, res) => {
    res.json(await create(req.body));
  })
  .delete('/:id', async (req, res) => {
    res.json(await deleteUseCase({id: req.params.id}));
  })
  .put('/:id', async (req, res) => {
    res.json(await edit({id: req.params.id, ...req.body}));
  });

export default router;
