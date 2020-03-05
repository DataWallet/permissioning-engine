import {Router} from 'express';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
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

const router = Router();
router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    res.json(await getAll({companyId: req.user.companyId}));
  })
  .post('/', async (req, res) => {
    res.json(
      await create({
        ...req.body,
        companyId: req.user.companyId,
      }),
    );
  })
  .delete('/:id', async (req, res) => {
    res.json(await deleteCategory({id: req.params.id}));
  })
  .put('/:id', async (req, res) => {
    res.json(await edit({id: req.params.id, ...req.body}));
  })
  .put('/use_case_display_order/:id', async (req, res) => {
    res.json(await editUseCasesDisplayOrder({id: req.params.id, ...req.body}));
  })
  .get('/:useCaseCategoryId/use_cases', async (req, res) => {
    const {useCaseCategoryId} = req.params;
    res.json(await getAllByCategory(useCaseCategoryId));
  })
  .get('/:useCaseCategoryId/use_cases/:id', async (req, res) => {
    const {id} = req.params;
    res.json(await getUseCase(id));
  })
  .post('/:useCaseCategoryId/use_cases', async (req, res) => {
    res.json(await createUseCase({...req.body, companyId: req.user.companyId}));
  })
  .delete('/:useCaseCategoryId/use_cases/:id', async (req, res) => {
    res.json(await deleteUseCase({id: req.params.id}));
  })
  .put('/:useCaseCategoryId/use_cases/:id', async (req, res) => {
    res.json(await editUseCase({id: req.params.id, ...req.body}));
  });

export default router;
