import passport from 'passport';
import {Router} from 'express';
import omit from 'lodash/omit';
import {findUser} from '../models/user';

const router = Router();

async function getTrimmedUser(selector) {
  const UNSAFE_VALUES = ['password', '_id', '_rev'];

  const rawUser = await findUser(selector);
  // eslint-disable-next-line no-underscore-dangle
  rawUser.id = rawUser._id;
  return omit(rawUser, UNSAFE_VALUES);
}

router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(await getTrimmedUser({_id: req.user}));
  },
);

export default router;
