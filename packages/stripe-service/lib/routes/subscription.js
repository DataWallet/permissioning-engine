import {Router} from 'express';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import Subscription from '../models/subscription';
import {stripe} from '../config';

const router = Router();

router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    const {companyId} = req.user;
    res.json(await Subscription.findByCompanyId({companyId}));
  })
  .delete('/', async (req, res) => {
    const {companyId} = req.user;
    const subscription = await Subscription.findByCompanyId({companyId});

    await stripe.subscriptions.update(subscription.id, {
      cancel_at_period_end: true,
    });

    res.sendStatus(204);
  })
  .post('/', async (req, res) => {
    const {companyId} = req.user;
    const subscription = await Subscription.findByCompanyId({companyId});

    await stripe.subscriptions.update(subscription.id, {
      cancel_at_period_end: false,
    });

    res.sendStatus(204);
  });

export default router;
