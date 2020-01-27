import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';
import {createIfNotExists, getPrivateKey} from './models/user';
import {createManyUseCase} from '../choices/models/choice';
import {getAllByUserId} from '../use-cases/models/use-case';

const router = Router();

export async function handleUserLogin(req) {
  const {userId, companyId, email} = req.user;
  const user = await createIfNotExists({userId});

  // on login users will be opted into/out of any use cases they
  // haven't interacted with before.
  const useCases = await getAllByUserId({companyId, userId});
  const newUseCases = useCases
    .filter(uc => uc.isOptedIn === null)
    .map(uc => ({
      ...uc,
      isOptedIn: uc.defaultSetting,
    }));

  if (newUseCases.length) {
    const insertedUseCases = await createManyUseCase({
      userId,
      companyId,
      useCases: newUseCases,
    });

    const messagesSendPromises = insertedUseCases.map(x =>
      send(
        UserChoiceChange.serialize({
          userId,
          companyId,
          choosableId: x.id,
          choosableType: 'use-case',
          email,
          correlationId: req.traceId,
          optIn: x.isOptedIn,
          useAdminWallet: true,
          choiceId: x.id,
        }),
      ),
    );
    await Promise.all([
      createManyUseCase({
        userId,
        companyId,
        useCases: newUseCases,
      }),
      ...messagesSendPromises,
    ]);
  }

  return user;
}

router
  .use(passport.authenticate('jwt', {session: false}))
  .post(
    '/login',
    wrapRoute(async (req, res) =>
      handleUserLogin(req).then(user => res.json(user)),
    ),
  )
  .get(
    '/private_key',
    wrapRoute(async (req, res) => {
      const {userId} = req.user;
      const privKey = await getPrivateKey({userId});
      res.json(privKey);
    }),
  );

export default router;
