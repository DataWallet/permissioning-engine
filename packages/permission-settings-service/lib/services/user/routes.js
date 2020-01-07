import {Router} from 'express';
import passport from 'passport';
import * as R from 'ramda';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {send} from '@datawallet/bus-stop';
import {UserChoiceChange} from '@datawallet/bus-stop/lib/messages/user-choice-change';
import {createIfNotExists} from './models/user';
import {getAll as getCategories} from '../use-cases/models/category';
import {createMany} from '../choices/models/choice';
import {getByCategoryId} from '../use-cases/models/use-case';

const router = Router();

router.use(passport.authenticate('jwt', {session: false}));
router.post(
  '/login',
  wrapRoute(async (req, res) => {
    const {userId, companyId, email} = req.user;
    const [user, newUser] = await createIfNotExists({userId});
    if (newUser) {
      // record default choices on chain
      const categories = await getCategories(companyId);

      const allUseCases = await R.pipe(
        R.map(x => getByCategoryId(x.id)),
        proms => Promise.all(proms),
      )(categories);
      const useCases = R.flatten(allUseCases);

      await Promise.all([
        createMany({
          userId,
          companyId,
          useCases,
        }),
        useCases.map(x =>
          send(
            UserChoiceChange.serialize({
              userId,
              companyId,
              useCaseId: x.id,
              email,
              correlationId: req.traceId,
              optIn: x.defaultSetting,
            }),
          ),
        ),
      ]);
    }
    res.json(user);
  }),
);

export default router;
