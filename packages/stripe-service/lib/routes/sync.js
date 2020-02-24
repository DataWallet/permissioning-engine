import {Router} from 'express';
import debugConfig from 'debug';
import {withTransaction} from '@datawallet/common/node/postgres/query';
import flatten from 'lodash/flatten';
import {postgresSchema as schema, stripe} from '../config';
import Plan from '../models/plan';
import StripeCustomer from '../models/stripe-customer';
import Subscription from '../models/subscription';
import PaymentMethod from '../models/payment-method';
import Company from '../models/company';

const debug = debugConfig(`stripe-service:sync`);

const router = Router();

function getPlans() {
  return new Promise((resolve, reject) => {
    stripe.plans.list({}, (err, plans) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(plans.data.map(Plan.fromStripe));
    });
  });
}

function getCustomers() {
  return new Promise((resolve, reject) => {
    stripe.customers.list({}, (err, customers) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(customers.data.map(StripeCustomer.fromStripe));
    });
  });
}

function getSubscriptions() {
  return new Promise((resolve, reject) => {
    stripe.subscriptions.list({}, (err, subscriptions) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(subscriptions.data.map(Subscription.fromStripe));
    });
  });
}

function getPaymentMethods(customerId) {
  return new Promise((resolve, reject) => {
    stripe.paymentMethods.list(
      {customer: customerId, type: 'card'},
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

export async function sync() {
  await withTransaction(async tx => {
    await tx(`TRUNCATE TABLE ${schema}payment_methods`);
    await tx(`TRUNCATE TABLE ${schema}subscriptions`);
    await tx(`TRUNCATE TABLE ${schema}plans`);
    await tx(`TRUNCATE TABLE ${schema}companies`);
    await tx(`TRUNCATE TABLE ${schema}stripe_customers`);

    const plans = await getPlans();
    debug(plans);

    await Promise.all(plans.map(plan => Plan.create(plan, tx)));

    const customers = await getCustomers();
    debug(customers);

    await Promise.all(
      customers.map(customer => StripeCustomer.create(customer, tx)),
    );

    const companies = customers
      .filter(c => Boolean(c.metadata.datawallet_company_id))
      .map(c => ({
        id: c.metadata.datawallet_company_id,
        stripeCustomerId: c.id,
      }));
    debug(companies);

    await Promise.all(companies.map(company => Company.create(company, tx)));

    const subscriptions = await getSubscriptions();
    debug(subscriptions);

    await Promise.all(
      subscriptions.map(subscription => Subscription.create(subscription, tx)),
    );

    const paymentMethods = await Promise.all(
      customers.map(({id}) => getPaymentMethods(id)),
    );
    debug(paymentMethods);

    await Promise.all(
      flatten(paymentMethods).map(paymentMethod =>
        PaymentMethod.create(paymentMethod, tx),
      ),
    );
  });
}

router.post('/', async (req, res) => {
  try {
    await sync();
  } catch (e) {
    console.error(e);
    res.sendStatus(500);
    return;
  }

  res.sendStatus(201);
});

export default router;
