import passport from 'passport';
import {Router} from 'express';
import {getAllByUserIdAndServiceName} from '../models/third-party-integrations';
import * as providers from './providers';

const router = Router();

router.get(
  '/:providerName',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const settings = await getAllByUserIdAndServiceName(
      req.user,
      req.params.providerName,
    );
    res.json(settings);
  },
);

Object.keys(providers).forEach(providerName => {
  const subRouter = providers[providerName];
  router.use(`/${providerName}`, subRouter);
});

export default router;
