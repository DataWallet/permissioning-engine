import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {
  getAll as getCategories,
  getOne as getCategory,
} from './models/category';
import fetch from '../reading-service-fetch';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))
  .get(
    '/',
    wrapRoute(async (req, res) => {
      const {companyId} = req.user;
      const categories = await getCategories(companyId);
      res.json(categories);
    }),
  )
  .get(
    '/:categoryId',
    wrapRoute(async (req, res) => {
      const {companyId} = req.user;
      const category = await getCategory(req.params.categoryId);
      if (category == null) {
        res.status(404).send();
        return;
      }

      const {name, description, useCaseIds} = category;
      const useCases = await Promise.all(
        useCaseIds.map(async useCaseId =>
          fetch(`use-cases/${useCaseId}`, {companyId}),
        ),
      );
      res.json({
        id: req.params.categoryId,
        name,
        description,
        useCases: useCases
          .filter(useCase => !useCase.Retired)
          .map(useCase => ({
            ...useCase.useCase,
            dataPointGroups: useCase.dataPointGroups,
          })),
      });
    }),
  );

export default router;
