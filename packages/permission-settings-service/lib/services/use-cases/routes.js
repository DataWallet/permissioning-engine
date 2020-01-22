import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';

import {
  getAll as getCategories,
  getOne as getCategory,
} from './models/category';

import {getAllByUserId as getBusinessCategories} from './models/business-category';

import {
  getByCategoryId as getUseCasesByCategoryId,
  getAllByUserId as getAllUseCasesByUserId,
} from './models/use-case';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))
  .get(
    '/',
    wrapRoute(async (req, res) => {
      const {companyId, userId} = req.user;
      const useCases = await getAllUseCasesByUserId({
        companyId,
        userId,
      });
      res.json(useCases);
    }),
  )
  .get(
    '/business-categories',
    wrapRoute(async (req, res) => {
      const {companyId, userId} = req.user;
      const [sale, share] = await Promise.all([
        getBusinessCategories({
          companyId,
          userId,
          type: 'buyers',
        }),
        getBusinessCategories({
          companyId,
          userId,
          type: 'shares',
        }),
      ]);
      res.json({
        sale,
        share,
      });
    }),
  )
  .get(
    '/categories',
    wrapRoute(async (req, res) => {
      const {companyId} = req.user;
      const categories = await getCategories(companyId);
      res.json(categories);
    }),
  )
  .get(
    '/categories/:categoryId',
    wrapRoute(async (req, res) => {
      const {categoryId} = req.params;
      const {userId} = req.user;

      // TODO get category and use cases in one query
      const [category, useCases] = await Promise.all([
        getCategory(categoryId),
        getUseCasesByCategoryId(categoryId, userId),
      ]);

      if (category == null) {
        res.status(404).send();
        return;
      }

      const {name, description} = category;

      res.json({
        id: req.params.categoryId,
        name,
        description,
        useCases,
      });
    }),
  );

export default router;
