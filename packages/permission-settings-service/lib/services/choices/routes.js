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
    await Promise.all([
      createMany({
        userId,
        companyId,
        useCases,
        isOptedIn: optIn,
      }),
      ...useCases.map(({publicId}) =>
        send(
          UserChoiceChange.serialize({
            companyId,
            optIn,
            useCaseId: publicId,
            userId,
            email,
          }),
        ),
      ),
    ]);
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
