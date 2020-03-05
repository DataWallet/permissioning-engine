import React from 'react';
import Plaid from '@datawallet/ui/providers/plaid';
import Stripe from '@datawallet/ui/providers/stripe';

const plaidConfig = {
  clientName: 'Datawallet',
  env: 'sandbox',
  apiVersion: 'v2',
  key: 'cf8130cd8cbe4f97c302157f841901',
  product: ['auth', 'transactions'],
};
const stripeConfig = {
  pubKey: 'pk_test_Ehd6IcDhcNX5gkZAlFtWSF1q00hlbzsi2m',
};

const ProvidedContainer = ({children}) => {
  return (
    <Plaid.Provider initialState={plaidConfig}>
      <Stripe.Provider initialState={stripeConfig}>{children}</Stripe.Provider>
    </Plaid.Provider>
  );
};

export default function StoryPaymentProvider() {
  const s = story => <ProvidedContainer>{story()}</ProvidedContainer>;
  s.displayName = 'StoryPaymentProvider';
  return s;
}
