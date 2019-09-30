import {Router} from 'express';
import {
  getAll,
  create,
  edit,
  editUseCasesDisplayOrder,
  deleteCategory,
} from '../models/use-case-category';
import jwtAuthenticate from '../utils/jwt-authenticate';

const router = Router();
router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    res.json(await getAll());
  })
  .post('/', async (req, res) => {
    res.json(await create(req.body));
  })
  .delete('/:id', async (req, res) => {
    res.json(await deleteCategory({id: req.params.id}));
  })
  .put('/:id', async (req, res) => {
    res.json(await edit({id: req.params.id, ...req.body}));
  });

export default router;
