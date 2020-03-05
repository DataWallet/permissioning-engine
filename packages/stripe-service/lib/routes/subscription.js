import {Router} from 'express';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import Subscription from '../models/subscription';

const router = Router();

router.use(jwtAuthenticate).get('/', async (req, res) => {
  const {companyId} = req.user;
  res.json(await Subscription.findByCompanyId({companyId}));
});

export default router;
