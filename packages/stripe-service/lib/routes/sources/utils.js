import {stripe, plaid} from '../../config';
import getPaginatedStripeData from '../../utils/get-paginated-stripe-data';

const OK_ERRORS = {
  BANK_ACCOUNT_EXISTS: 'bank_account_exists',
};

// eslint-disable-next-line import/prefer-default-export
export async function createSourceIfNeededFromPublicToken({
  publicToken,
  accountId,
  stripeCustomerId,
}) {
  const {access_token: accessToken} = await plaid.exchangePublicToken(
    publicToken,
  );
  const {
    stripe_bank_account_token: sourceFromToken,
  } = await plaid.createStripeToken(accessToken, accountId);

  let source;
  try {
    source = await stripe.customers.createSource(stripeCustomerId, {
      source: sourceFromToken,
    });
  } catch (e) {
    switch (e.code) {
        // NOTE: this probably(?) only happens in DEV since we're always using
        // Plaid's stripe fake account
      case OK_ERRORS.BANK_ACCOUNT_EXISTS: {
        [source] = await getPaginatedStripeData(params =>
                                                stripe.customers.listSources(stripeCustomerId, params),
                                               );
        break;
      }
      default:
        throw e;
    }
  }

  return source;
}
