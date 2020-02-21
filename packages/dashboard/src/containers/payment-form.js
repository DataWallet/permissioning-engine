import React, {useEffect} from 'react';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import {Box, Tab, Tabs} from 'grommet';
import {Checkmark} from 'grommet-icons';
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

  const plaidHandler = window.Plaid.create({
    clientName: 'Datawallet',
    env: 'sandbox',
    apiVersion: 'v2',
    key: 'cf8130cd8cbe4f97c302157f841901',
    product: ['auth', 'transactions'],
    onSuccess: async (publicToken, {account_id: accountId}) => {
      await fetch('/plaid/get_access_token', {
        method: 'POST',
        body: JSON.stringify({
          publicToken,
          accountId,
        }),
      });
      fetchSubscription();
    },
    onExit: () => {},
  });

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
            <Button
              primary
              label={
                <FormattedText
                  id="dashboard.payment.direct-debit"
                  defaultMessage="Pay with your bank"
                  color="light-2"
                />
              }
              onClick={() => plaidHandler.open()}
            />
          </Box>
        </Tab>
      </Tabs>
    </Box>
  );
}

export default injectStripe(PaymentForm);
