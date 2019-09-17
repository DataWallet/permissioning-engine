import {Router} from 'express';
import passport from 'passport';
import {webhooks} from '../../providers';

const router = Router();

router.put(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const {requestType, url} = req.body;
    // todo body check

    await webhooks.saveSettings({
      userId: req.user,
      requestType,
      url,
    });
    res.status(204).send();
  },
);

export default router;
