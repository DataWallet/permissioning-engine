import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {getPrivateKey, handleUserLogin} from '../services/user';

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
  );

export default router;
