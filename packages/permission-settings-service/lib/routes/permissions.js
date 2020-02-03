import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {
  getUseCasesAndCategoriesForUser,
  getAllUseCasesByUserId,
  getCategories,
} from '../services/use-cases';

const router = Router();

router.use(passport.authenticate('jwt', {session: false}));

const useCasesRouter = Router()
  .get(
    '/',
    wrapRoute(async (req, res) => {
      const {companyId, userId} = req.user;

      const json = await getAllUseCasesByUserId({companyId, userId});

      res.json(json);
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
      const {
        user: {userId},
        params: {categoryId},
      } = req;

      const json = await getUseCasesAndCategoriesForUser({userId, categoryId});

      return json ? res.json(json) : res.status(404).send();
    }),
  );

router.use('/use-cases', useCasesRouter);

export default router;
