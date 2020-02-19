import React, {useEffect} from 'react';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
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

  return (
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
  );
}

export default injectStripe(PaymentForm);
