import PaymentMethod from '../../models/payment-method';
import {stripe} from '../../config';

// eslint-disable-next-line import/prefer-default-export
export async function attachPaymentMethod({stripeCustomerId, paymentMethodId}) {
  const paymentMethods = await PaymentMethod.findByStripeCustomerId({
    stripeCustomerId,
  });
  const alreadyAttached = paymentMethods.find(({id}) => id === paymentMethodId);

  if (alreadyAttached) {
    return alreadyAttached;
  }
  return stripe.paymentMethods.attach(paymentMethodId, {
    customer: stripeCustomerId,
  });
}
