import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {getPrivateKey, handleUserLogin} from '../services/user';
import {getUserActivity} from '../services/activity';

const router = Router();

router
  .use(passport.authenticate('jwt', {session: false}))
  .post(
    '/login',
    wrapRoute(async (req, res) => {
      const {
        user: {userId, companyId, email},
        traceId,
      } = req;

      const user = await handleUserLogin({
        userId,
        companyId,
        email,
        traceId,
      });

      res.json(user);
    }),
  )
  .get(
    '/private_key',
    wrapRoute(async (req, res) => {
      const {userId} = req.user;

      const privKey = await getPrivateKey({userId});

      res.json(privKey);
    }),
  )
  .get(
    '/:user/activity',
    wrapRoute(async (req, res) => {
      const userId = req.params.user;

      const json = await getUserActivity({userId});

      return res.json(json);
    }),
  );

export default router;
