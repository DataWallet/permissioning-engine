import {Router} from 'express';
import {getAllByUserIdAndServiceName} from '../models/third-party-integrations';
import * as providers from './providers';
import jwtAuthenticate from '../utils/jwt-authenticate';

const router = Router();

router.get('/:providerName', jwtAuthenticate, async (req, res) => {
  const settings = await getAllByUserIdAndServiceName(
    req.user.id,
    req.params.providerName,
  );
  res.json(settings);
});

Object.keys(providers).forEach(providerName => {
  const subRouter = providers[providerName];
  router.use(`/${providerName}`, jwtAuthenticate, subRouter);
});

export default router;
