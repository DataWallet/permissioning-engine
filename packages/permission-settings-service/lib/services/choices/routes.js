import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';
import {
  createManyUseCase,
  createManyBusinessCategorySale,
} from './models/choice';

const router = Router();

function userChoiceUseCase(optIn) {
  return wrapRoute(async (req, res) => {
    const {userId} = req.params;
    const {companyId, email} = req.user;
    const useCases = req.body;
    const choices = await createManyUseCase({
      userId,
      companyId,
      useCases,
      isOptedIn: optIn,
    });
    await Promise.all(
      choices.map(choice =>
        send(
          UserChoiceChange.serialize({
            companyId: choice.companyId,
            optIn: choice.isOptedIn,
            choosableId: choice.choosableId,
            choosableType: 'use-case',
            userId: choice.userId,
            email,
            choiceId: choice.id,
            correlationId: req.traceId,
          }),
        ),
      ),
    );
    res.status(201).send();
  });
}

function userChoiceDpgSale(optIn) {
  return wrapRoute(async (req, res) => {
    const {userId} = req.params;
    const {companyId, email} = req.user;
    const businessCategories = req.body;
    const choices = await createManyBusinessCategorySale({
      userId,
      companyId,
      businessCategories,
      isOptedIn: optIn,
    });
    await Promise.all(
      choices.map(choice =>
        send(
          UserChoiceChange.serialize({
            companyId: choice.companyId,
            optIn: choice.isOptedIn,
            choosableId: choice.choosableId,
            choosableType: 'business-category-sale',
            userId: choice.userId,
            email,
            choiceId: choice.id,
            correlationId: req.traceId,
          }),
        ),
      ),
    );
    res.status(201).send();
  });
}

router
  .use(passport.authenticate('jwt', {session: false}))
  .post(
    '/:userId/opt-out-from-use-cases',
    passport.authenticate('jwt', {session: false}),
    userChoiceUseCase(false),
  )
  .post(
    '/:userId/opt-in-to-use-cases',
    passport.authenticate('jwt', {session: false}),
    userChoiceUseCase(true),
  )
  .post(
    '/:userId/opt-out-from-dpg-sale',
    passport.authenticate('jwt', {session: false}),
    userChoiceDpgSale(false),
  )
  .post(
    '/:userId/opt-in-to-dpg-sale',
    passport.authenticate('jwt', {session: false}),
    userChoiceDpgSale(true),
  );

export default router;
