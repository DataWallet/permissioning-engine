import {Router} from 'express';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import cosmosFetch from '../helpers/cosmos';

import {
  deleteCategory,
  getCategories,
  getCategory,
  setCategory,
} from '../services/use-case-categories-storage';

const router = Router();

router.get(
  '/',
  wrapRoute(async (req, res) => {
    const categories = await getCategories();
    res.json(categories);
  }),
);

router.get(
  '/:categoryId',
  wrapRoute(async (req, res) => {
    const category = await getCategory(req.params.categoryId);
    if (category == null) {
      res.status(404).send();
    } else {
      const {name, description, useCaseIds} = category;
      const useCases = await Promise.all(
        useCaseIds.map(async useCaseId =>
          cosmosFetch(`permissions/use-cases/${useCaseId}`),
        ),
      );
      res.json({
        id: req.params.categoryId,
        name,
        description,
        useCases: useCases.map(useCase => ({
          ...useCase.useCase,
          dataPointGroups: useCase.dataPointGroups,
        })),
      });
    }
  }),
);

router.post(
  '/',
  wrapRoute(async (req, res) => {
    const {id, name, description, useCaseIds} = req.body;
    await setCategory(id, {
      name,
      description,
      useCaseIds,
    });
    res.status(201).send();
  }),
);

router.put(
  '/:categoryId',
  wrapRoute(async (req, res) => {
    const {name, description, useCaseIds} = req.body;
    await setCategory(req.params.categoryId, {
      name,
      description,
      useCaseIds,
    });
    res.status(200).send();
  }),
);

router.post(
  '/:categoryId/usecases/:useCaseId',
  wrapRoute(async (req, res) => {
    const category = await getCategory(req.params.categoryId);
    if (category == null) {
      res.status(404).send();
      return;
    }

    const useCaseIds = category.useCaseIds.add(req.params.useCaseId);

    const updatedCategory = {
      ...category,
      useCaseIds,
    };

    await setCategory(req.params.categoryId, updatedCategory);
    res.status(200).send();
  }),
);

router.delete(
  '/:categoryId/usecases/:useCaseId',
  wrapRoute(async (req, res) => {
    // TODO: Validate that the usecase has no opted-out users. Also any other validation?
    const category = await getCategory(req.params.categoryId);
    if (category == null) {
      res.status(404).send();
      return;
    }

    const updatedCategory = {
      ...category,
      useCaseIds: category.useCaseIds.filter(e => e !== req.params.useCaseId),
    };

    await setCategory(req.params.categoryId, updatedCategory);
    res.status(200).send();
  }),
);

router.delete(
  '/:categoryId',
  wrapRoute(async (req, res) => {
    // TODO: Validate that the category has no usecases?
    await deleteCategory(req.params.categoryId);
    res.status(200).send();
  }),
);

export default router;
