import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {
  deleteCategory,
  getCategories,
  getCategory,
  setCategory,
} from './storage';

const routes = Router();

routes.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  wrapRoute(async (req, res) => {
    console.log(req.user);
    const categories = await getCategories();
    console.log('>', categories);
    res.json(categories);
  }),
);

routes.get(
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

// TODO [BUS] move this code into handlers

routes.post(
  '/',
  wrapRoute(async (req, res) => {
    const {id, name, description, useCaseIds} = req.body;
    await setCategory(id, {name, description, useCaseIds});
    res.status(201).send();
  }),
);

routes.put(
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

routes.post(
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

routes.delete(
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

routes.delete(
  '/:categoryId',
  wrapRoute(async (req, res) => {
    // TODO: Validate that the category has no usecases?
    await deleteCategory(req.params.categoryId);
    res.status(200).send();
  }),
);

export default routes;
