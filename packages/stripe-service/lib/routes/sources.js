import {Router} from 'express';
import jwtAuthenticate from '@datawallet/admin-service/lib/utils/jwt-authenticate'; // eslint-disable-line
import Subscription from '../models/subscription';
import Source from '../models/source';
import Company from '../models/company';
import {stripe, plaid} from '../config';

const router = Router();

router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    const {companyId} = req.user;
    res.json(await Source.findByCompanyId({companyId}));
  })
  .post('/', async (req, res) => {
    const {
      user: {companyId},
      body: {publicToken, accountId},
    } = req;

    const {stripeCustomerId} = await Subscription.findByCompanyId({companyId});

    const {access_token: accessToken} = await plaid.exchangePublicToken(
      publicToken,
    );
    const {stripe_bank_account_token: source} = await plaid.createStripeToken(
      accessToken,
      accountId,
    );

    await stripe.customers.createSource(stripeCustomerId, {
      source,
    });

    res.sendStatus(204);
  })
  .delete('/', async (req, res) => {
    const {
      user: {companyId},
      body: {id},
    } = req;
    const {stripeCustomerId} = await Company.findById(companyId);

    await stripe.customers.deleteSource(stripeCustomerId, id);

    res.sendStatus(204);
  });

export default router;
