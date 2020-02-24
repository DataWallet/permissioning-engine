import React, {useEffect, useState, useCallback} from 'react';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import {Box, Tab, Tabs} from 'grommet';
import {Checkmark} from 'grommet-icons';
import CardForm from '@datawallet/ui/screens/admin/billing-settings/card-form';
import Spinner from '@datawallet/ui/components/spinner';
import AnimatedCheckmark from '@datawallet/ui/components/animated-checkmark';
import Company from '../state/company';
import Authentication from '../state/authentication';
import Subscription from '../state/subscription';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const STATES = {
  FORM: 'FORM',
  SUBMITTING: 'SUBMITTING',
  SUCCESS: 'SUCCESS',
};

function PaymentForm() {
  const {fetch} = Authentication.useContainer();
  const {company, fetchCompany} = Company.useContainer();
  const {fetchSubscription} = Subscription.useContainer();
  const [paymentMethodId, setPaymentMethodId] = useState(null);
  const [formState, setFormState] = useState(STATES.FORM);

  useEffect(() => {
    if (!company) {
      fetchCompany();
    }
  }, [fetchCompany, company]);

  const handleSubmit = async () => {
    setFormState(STATES.SUBMITTING);

    // TODO extract to service
    await fetch('/payment_methods', {
      method: 'POST',
      body: JSON.stringify({
        id: paymentMethodId,
      }),
    });

    await sleep(5000);
    setFormState(STATES.SUCCESS);

    await sleep(1000);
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

  const onPaymentMethod = useCallback(
    ({paymentMethod}) => setPaymentMethodId(paymentMethod.id),
    [],
  );

  if (formState === STATES.SUBMITTING) {
    return (
      <Box align="center" pad="xlarge" justify="center">
        <Spinner color="primary" size="48px" />
      </Box>
    );
  }

  if (formState === STATES.SUCCESS) {
    return (
      <Box align="center" pad="xlarge" justify="center" gap="large">
        <AnimatedCheckmark size="128px" />
        <Box gap="medium">
          <FormattedText
            id="settings.billing.payment-success-message"
            defaultMessage="TODO: Congratulations message"
          />
          <FormattedText
            id="settings.billing.payment-transaction-id"
            defaultMessage="TODO: Something something transaction id {result}"
          />
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <Tabs>
        <Tab title="Credit card">
          <Box pad="medium">
            <CardForm onChange={onPaymentMethod} />
          </Box>
          <Box pad="medium">
            {/* <form> */}
            {/*   <CardElement /> */}
            {/* </form> */}
            <Button
              disabled={!paymentMethodId}
              label={
                <FormattedText
                  id="dismiss-modal-button"
                  defaultMessage="Save & Pay"
                  color="light-1"
                />
              }
              icon={<Checkmark color="light-1" size="small" />}
              reverseIcon
              onClick={handleSubmit}
              pad="small"
              primary
            />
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

export default PaymentForm;
