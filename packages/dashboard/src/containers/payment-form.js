import React, {useEffect, useState, useCallback} from 'react';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import {Box, Tab, Tabs, Text} from 'grommet';
import {Checkmark} from 'grommet-icons';
import CardForm from '@datawallet/ui/screens/admin/billing-settings/card-form';
import Spinner from '@datawallet/ui/components/spinner';
import AnimatedCheckmark from '@datawallet/ui/components/animated-checkmark';
import Company from '../state/company';
import Authentication from '../state/authentication';
import Subscription from '../state/subscription';
import PaymentMethods from '../state/payment-methods';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const STATES = {
  FORM: 'FORM',
  SUBMITTING: 'SUBMITTING',
  SUCCESS: 'SUCCESS',
};

function PaymentForm() {
  const {fetch} = Authentication.useContainer();
  const {company, fetchCompany} = Company.useContainer();
  const {
    fetchSubscription,
    fetchSource,
    source,
    deleteSource,
  } = Subscription.useContainer();
  const {fetchPaymentMethods} = PaymentMethods.useContainer();
  const [paymentMethodId, setPaymentMethodId] = useState(null);
  const [formState, setFormState] = useState(STATES.FORM);

  useEffect(() => {
    if (!company) {
      fetchCompany();
    }
  }, [fetchCompany, company]);

  useEffect(() => {
    fetchSource();
  }, [fetchSource]);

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
    fetchPaymentMethods();
  };

  const plaidHandler = window.Plaid.create({
    clientName: 'Datawallet',
    env: 'sandbox',
    apiVersion: 'v2',
    key: 'cf8130cd8cbe4f97c302157f841901',
    product: ['auth', 'transactions'],
    onSuccess: async (publicToken, metadata) => {
      const {account_id: accountId} = metadata;
      await fetch('/sources', {
        method: 'POST',
        body: JSON.stringify({
          publicToken,
          accountId,
        }),
      });
      await sleep(2000);
      fetchSource();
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
            {source && (
              <Box direction="row" gap="medium">
                <Box>
                  <Text>{source.bankName}</Text>
                  <Text>{source.routingNumber}</Text>
                  <Text>{source.last4}</Text>
                  <Text>{source.status}</Text>
                </Box>
                <Box>
                  <Button
                    primary
                    onClick={async () => {
                      await deleteSource(source.id);
                      await sleep(2000);
                      fetchSource();
                    }}
                    label={
                      <FormattedText
                        id="dashboard.payment.remove-direct-debit"
                        defaultMessage="Remove bank account"
                        color="light-2"
                      />
                    }
                  />
                </Box>
              </Box>
            )}

            {!source && (
              <Button
                primary
                label={
                  <FormattedText
                    id="dashboard.payment.direct-debit"
                    defaultMessage="Connect your bank account"
                    color="light-2"
                  />
                }
                onClick={() => plaidHandler.open()}
              />
            )}
          </Box>
        </Tab>
      </Tabs>
    </Box>
  );
}

export default PaymentForm;
