import {Router} from 'express';
import {stripe, plaid} from '../config';
import jwtAuthenticate from '@datawallet/admin-service/lib/utils/jwt-authenticate'; // eslint-disable-line
import Subscription from '../models/subscription';

const router = Router();

router.use(jwtAuthenticate).post('/get_access_token', async (req, res) => {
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
});

export default router;
