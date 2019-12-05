import {Router} from 'express';
import passport from 'passport';
import wrapRoute from '@datawallet/common/node/express-middleware/wrap-route';
import {createIfNotExists} from './models/user';

const router = Router();

router.use(passport.authenticate('jwt', {session: false}));
router.post(
  '/login',
  wrapRoute(async (req, res) => {
    const {userId} = req.user;
    const response = await createIfNotExists({userId});
    res.json(response);
  }),
);

export default router;
