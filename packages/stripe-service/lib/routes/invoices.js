import {Router} from 'express';
import passport from 'passport';
import Subscription from '../models/subscription';
import {stripe} from '../config';
import getPaginatedStripeData from '../utils/get-paginated-stripe-data';
import Company from '../models/company';

export async function payLatestInvoice({
  stripeCustomerId,
  paymentMethod,
  source,
}) {
  const {latestInvoiceId} = await Subscription.findByStripeCustomerId({
    stripeCustomerId,
  });
  const latestInvoice = await stripe.invoices.retrieve(latestInvoiceId);

  if (latestInvoice.paid) {
    return latestInvoice;
  }

  return stripe.invoices.pay(
    latestInvoice.id,
    source ? {source: source.id} : {payment_method: paymentMethod.id},
  );
}

export async function getAllInvoices({stripeCustomerId}) {
  const invoices = await getPaginatedStripeData(opts =>
    stripe.invoices.list({
      customer: stripeCustomerId,
      ...opts,
    }),
  );
  return invoices.data;
}

const router = Router();

router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const {stripeCustomerId} = await Company.findById(req.user.companyId);
    res.json(await getAllInvoices({stripeCustomerId}));
  },
);

export default router;
