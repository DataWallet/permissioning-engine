import {Router} from 'express';
import passport from 'passport';
import Subscription from '../models/subscription';
import {stripe} from '../config';
import getPaginatedStripeData from '../utils/get-paginated-stripe-data';

export async function payLatestInvoice({stripeCustomerId}) {
  const {latestInvoiceId} = await Subscription.findByStripeCustomerId({
    stripeCustomerId,
  });
  const latestInvoice = await stripe.invoices.retrieve(latestInvoiceId);

  if (latestInvoice.paid) {
    return latestInvoice;
  }

  return stripe.invoices.pay(latestInvoice.id);
}

export async function getAllInvoices({stripeCustomerId}) {
  const invoices = await getPaginatedStripeData(opts =>
    stripe.invoices.list({
      customer: stripeCustomerId,
      ...opts,
    }),
  );
  return invoices;
}

const router = Router();

router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    res.json(await getAllInvoices());
  },
);

export default router;
