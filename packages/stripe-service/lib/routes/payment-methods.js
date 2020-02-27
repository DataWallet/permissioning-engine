import {Router} from 'express';
import passport from 'passport';
import {withTransaction} from '@datawallet/common/node/postgres/query';
import Company from '../models/company';
import {stripe} from '../config';
import Subscription from '../models/subscription';
import PaymentMethod from '../models/payment-method';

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

export async function payLatestInvoice({stripeCustomerId}) {
  const {latestInvoiceId} = await Subscription.findByStripeCustomerId({
    stripeCustomerId,
  });
  return new Promise((resolve, reject) => {
    // TODO check that it's unpaid before paying it?
    stripe.invoices.pay(latestInvoiceId, (err, invoice) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(invoice);
    });
  });
}

function fetchPaymentMethods({stripeCustomerId}) {
  return new Promise((resolve, reject) => {
    stripe.paymentMethods.list(
      {customer: stripeCustomerId, type: 'card'},
      (err, paymentMethods) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(paymentMethods.data.map(PaymentMethod.fromStripe));
      },
    );
  });
}

function getOrFetchPaymentMethods({companyId}) {
  return withTransaction(async tx => {
    const {stripeCustomerId} = await Company.findById(companyId, tx);

    const fromDb = await PaymentMethod.findByStripeCustomerId({
      stripeCustomerId,
    });
    if (fromDb.length > 0) {
      return fromDb;
    }

    const fromStripe = await fetchPaymentMethods({stripeCustomerId});
    return Promise.all(
      fromStripe.map(paymentMethod => PaymentMethod.create(paymentMethod, tx)),
    );
  });
}

router.get(
  '/',
  passport.authenticate('jwt', {session: false}),
  async (req, res) => {
    const {companyId} = req.user;
    const paymentMethods = await getOrFetchPaymentMethods({companyId});
    res.json(paymentMethods);
  },
);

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
