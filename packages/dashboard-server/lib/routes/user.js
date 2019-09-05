import passport from 'passport';
import {Router} from 'express';
import omit from 'lodash/omit';
import {findUser} from '../models/user';

const router = Router();

async function getTrimmedUser(selector) {
  const UNSAFE_VALUES = ['password'];
  const rawUser = await findUser(selector);
  return omit(rawUser, UNSAFE_VALUES);
}

router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(await getTrimmedUser({id: req.user}));
  },
);

export default router;
