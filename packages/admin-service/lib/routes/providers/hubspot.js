import {Router} from 'express';
import passport from 'passport';
import {hubspot} from '../../providers';

const router = Router();

router.get(
  '/properties',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(
      await hubspot.getProperties({
        companyId: req.user.companyId,
      }),
    );
  },
);

router.put(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const {requestType, synced, customProps} = req.body;

    await hubspot.saveSettings({
      companyId: req.user.companyId,
      requestType,
      synced,
      customProps,
    });

    res.status(204).send();
  },
);

export default router;
