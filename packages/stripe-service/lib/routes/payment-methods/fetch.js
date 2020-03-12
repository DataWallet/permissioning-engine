import getPaginatedStripeData from '../../utils/get-paginated-stripe-data';
import {stripe} from '../../config';
import PaymentMethod from '../../models/payment-method';

// eslint-disable-next-line import/prefer-default-export
export async function fetchPaymentMethods({stripeCustomerId}) {
  const paymentMethods = await getPaginatedStripeData(params =>
    stripe.paymentMethods.list({
      customer: stripeCustomerId,
      type: 'card',
      ...params,
    }),
  );
  return paymentMethods.map(PaymentMethod.fromStripe);
}
