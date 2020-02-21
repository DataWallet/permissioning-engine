import React, {useEffect} from 'react';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import {Box, Tab, Tabs} from 'grommet';
import {Checkmark} from 'grommet-icons';
import PlaidLink from 'react-plaid-link';
import {CardElement, injectStripe} from 'react-stripe-elements';
import Company from '../state/company';
import Authentication from '../state/authentication';
import Subscription from '../state/subscription';

function PaymentForm({elements: stripeElements, stripe}) {
  const {fetch} = Authentication.useContainer();
  const {company, fetchCompany} = Company.useContainer();
  const {fetchSubscription} = Subscription.useContainer();

  useEffect(() => {
    if (!company) {
      fetchCompany();
    }
  }, [fetchCompany, company]);

  const handleSubmit = async () => {
    const cardElement = stripeElements.getElement('card');

    const {paymentMethod} = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      metadata: {
        datawallet_company_id: company.id,
      },
    });

    // TODO extract to service
    await fetch('/payment_methods', {
      method: 'POST',
      body: JSON.stringify({
        id: paymentMethod.id,
      }),
    });

    fetchSubscription();
  };

  return (
    <Box>
      <Tabs>
        <Tab title="Credit card">
          <Box pad="medium">
            <form>
              <CardElement />
              <Button
                label={
                  <FormattedText
                    id="dismiss-modal-button"
                    defaultMessage="Got it!"
                    color="light-1"
                  />
                }
                icon={<Checkmark color="light-1" size="small" />}
                reverseIcon
                onClick={handleSubmit}
                pad="small"
                primary
              />
            </form>
          </Box>
        </Tab>
        <Tab title="Direct debit">
          <Box pad="medium" align="center">
            {/* TODO: when this is merged in we can style the button easier
                https://github.com/plaid/react-plaid-link/pull/63 */}
            <PlaidLink
              clientName="Datawallet"
              env="sandbox"
              apiVersion="v2"
              product={['auth', 'transactions']}
              publicKey="cf8130cd8cbe4f97c302157f841901"
              onExit={() => {}}
              onSuccess={async (publicToken, {account_id: accountId}) => {
                await fetch('/plaid/get_access_token', {
                  method: 'POST',
                  body: JSON.stringify({
                    publicToken,
                    accountId,
                  }),
                });
                fetchSubscription();
              }}
              // countryCodes={['US']}
              // language={navigator.language}
            >
              Pay with your bank account!
            </PlaidLink>
          </Box>
        </Tab>
      </Tabs>
    </Box>
  );
}

export default injectStripe(PaymentForm);
