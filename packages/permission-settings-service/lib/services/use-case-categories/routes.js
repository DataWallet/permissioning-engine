import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {getCategories, getCategory} from './storage';
import fetch from '../reading-service-fetch';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))
  .get(
    '/',
    wrapRoute(async (req, res) => {
      const categories = await getCategories();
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
      } else {
        const {name, description, useCaseIds} = category;
        const useCases = await Promise.all(
          useCaseIds.map(async useCaseId =>
            fetch(`permissions/use-cases/${useCaseId}`, {companyId}),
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

export default router;
