import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {userChoiceDpgSale, userChoiceUseCase} from '../services/choices';

const router = Router();
router
  .post(
    '/:userId/opt-out-from-use-cases',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {
        params: {userId},
        user: {companyId, email},
        body: {useCases},
        traceId,
      } = req;

      await userChoiceUseCase({
        optIn: false,
        userId,
        companyId,
        email,
        useCases,
        traceId,
      });

      res.status(201).send();
    }),
  )
  .post(
    '/:userId/opt-in-to-use-cases',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {
        params: {userId},
        user: {companyId, email},
        body: {useCases},
        traceId,
      } = req;

      await userChoiceUseCase({
        optIn: true,
        userId,
        companyId,
        email,
        useCases,
        traceId,
      });

      res.status(201).send();
    }),
  )
  .post(
    '/:userId/opt-out-from-dpg-sale',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {
        params: {userId},
        user: {companyId, email},
        body: {businessCategories},
        traceId,
      } = req;

      await userChoiceDpgSale({
        optIn: true,
        userId,
        companyId,
        email,
        businessCategories,
        traceId,
      });

      res.status(201).send();
    }),
  )
  .post(
    '/:userId/opt-in-to-dpg-sale',
    passport.authenticate('jwt', {session: false}),
    wrapRoute(async (req, res) => {
      const {
        params: {userId},
        user: {companyId, email},
        body: {businessCategories},
        traceId,
      } = req;

      await userChoiceDpgSale({
        optIn: true,
        userId,
        companyId,
        email,
        businessCategories,
        traceId,
      });

      res.status(201).send();
    }),
  );

export default router;
