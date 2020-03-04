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
import Source from '../models/source';
import getPaginatedStripeData from '../utils/get-paginated-stripe-data';

const debug = debugConfig(`stripe-service:sync`);

const router = Router();

async function getPlans() {
  const plans = await getPaginatedStripeData(params =>
    stripe.plans.list(params),
  );
  return plans.map(Plan.fromStripe);
}

async function getCustomers() {
  const customers = await getPaginatedStripeData(params =>
    stripe.customers.list(params),
  );
  return customers.map(StripeCustomer.fromStripe);
}

async function getSubscriptions() {
  const subscriptions = await getPaginatedStripeData(params =>
    stripe.subscriptions.list(params),
  );
  return subscriptions.map(Subscription.fromStripe);
}

async function getPaymentMethods(customerId) {
  const paymentMethods = await getPaginatedStripeData(params =>
    stripe.paymentMethods.list({
      customer: customerId,
      type: 'card',
      ...params,
    }),
  );
  return paymentMethods.map(PaymentMethod.fromStripe);
}

async function getSources(customerId) {
  const sources = await getPaginatedStripeData(params =>
    stripe.customers.listSources(customerId, params),
  );
  return sources.map(Source.fromStripe);
}

export async function sync() {
  await withTransaction(async tx => {
    await tx(`TRUNCATE TABLE ${schema}payment_methods`);
    await tx(`TRUNCATE TABLE ${schema}sources`);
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

    const sources = await Promise.all(customers.map(({id}) => getSources(id)));
    debug(sources);

    await Promise.all(
      flatten(sources).map(source => Source.create(source, tx)),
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
