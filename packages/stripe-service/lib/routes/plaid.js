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

  const subscription = await Subscription.findByCompanyId(companyId);

  try {
    const {access_token: accessToken} = await plaid.exchangePublicToken(
      publicToken,
    );
    const {
      stripe_bank_account_token: stripeToken,
    } = await plaid.createStripeToken(accessToken, accountId);

    await stripe.charges.create({
      amount: 65000,
      currency: 'usd',
      customer: subscription.stripeCustomerId,
      source: stripeToken,
    });
  } catch (e) {
    res.sendStatus(500);
  }
});

export default router;
