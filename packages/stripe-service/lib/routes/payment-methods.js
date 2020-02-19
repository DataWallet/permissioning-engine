import {Router} from 'express';
import passport from 'passport';
import Company from '../models/company';
import {stripe} from '../config';
import Subscription from '../models/subscription';

const router = Router();

function updateDefaultPaymentMethod({stripeCustomerId, paymentMethodId}) {
  return new Promise((resolve, reject) => {
    stripe.customers.update(
      stripeCustomerId,
      {invoice_settings: {default_payment_method: paymentMethodId}},
      (err, customer) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(customer);
      },
    );
  });
}

function attachPaymentMethod({stripeCustomerId, paymentMethodId}) {
  return new Promise((resolve, reject) => {
    stripe.paymentMethods.attach(
      paymentMethodId,
      {customer: stripeCustomerId},
      (err, paymentMethod) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(paymentMethod);
      },
    );
  });
}

async function payLatestInvoice({stripeCustomerId}) {
  const {latestInvoiceId} = await Subscription.findByStripeCustomerId({
    stripeCustomerId,
  });
  return new Promise((resolve, reject) => {
    stripe.invoices.pay(latestInvoiceId, (err, invoice) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(invoice);
    });
  });
}

router.post(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const {companyId} = req.user;
    const {id} = req.body;
    const {stripeCustomerId} = await Company.findById(companyId);
    try {
      await attachPaymentMethod({stripeCustomerId, paymentMethodId: id});
      await updateDefaultPaymentMethod({stripeCustomerId, paymentMethodId: id});
      await payLatestInvoice({stripeCustomerId});
      res.sendStatus(200);
    } catch (e) {
      console.error(e);
      res.sendStatus(500);
    }
  },
);

export default router;
