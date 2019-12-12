import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';
import {createMany} from './models/choice';

const router = Router();

function userChoice(optIn) {
  return wrapRoute(async (req, res) => {
    const {userId} = req.params;
    const {companyId, email} = req.user;
    const useCases = req.body;
    const choices = await createMany({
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
            useCaseId: choice.useCasePublicId,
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
    userChoice(false),
  )
  .post(
    '/:userId/opt-in-to-use-cases',
    passport.authenticate('jwt', {session: false}),
    userChoice(true),
  );

export default router;
