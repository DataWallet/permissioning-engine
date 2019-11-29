import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {
  getAll as getCategories,
  getOne as getCategory,
} from './models/category';

import {getByCategoryId as getUseCasesByCategoryId} from './models/use-case';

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
      const {categoryId} = req.params;
      const {userId} = req.user;
      const category = await getCategory(categoryId);

      if (category == null) {
        res.status(404).send();
        return;
      }

      // TODO get category and use cases in one query
      const {name, description} = category;

      const useCases = await getUseCasesByCategoryId(categoryId, userId);

      res.json({
        id: req.params.categoryId,
        name,
        description,
        useCases,
      });
    }),
  );

export default router;
