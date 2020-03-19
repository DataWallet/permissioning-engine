import {stripe} from '../../config';
import Plan from '../../models/plan';
import StripeCustomer from '../../models/stripe-customer';
import Subscription from '../../models/subscription';
import PaymentMethod from '../../models/payment-method';
import Source from '../../models/source';
import getPaginatedStripeData from '../../utils/get-paginated-stripe-data';

export async function getPlans() {
  const plans = await getPaginatedStripeData(params =>
    stripe.plans.list(params),
  );
  return plans.map(Plan.fromStripe);
}

export async function getCustomers() {
  const customers = await getPaginatedStripeData(params =>
    stripe.customers.list(params),
  );
  return customers.map(StripeCustomer.fromStripe);
}

export async function getSubscriptions() {
  const subscriptions = await getPaginatedStripeData(params =>
    stripe.subscriptions.list(params),
  );
  return subscriptions.map(Subscription.fromStripe);
}

export async function getPaymentMethods(customerId) {
  const paymentMethods = await getPaginatedStripeData(params =>
    stripe.paymentMethods.list({
      customer: customerId,
      type: 'card',
      ...params,
    }),
  );
  return paymentMethods.map(PaymentMethod.fromStripe);
}

export async function getSources(customerId) {
  const sources = await getPaginatedStripeData(params =>
    stripe.customers.listSources(customerId, params),
  );
  return sources.map(Source.fromStripe);
}
