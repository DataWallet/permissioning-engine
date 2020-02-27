import React, {useEffect, useState} from 'react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import {StripeProvider, Elements} from 'react-stripe-elements';
import Checkout from '@datawallet/ui/components/dashboard/checkout';
import theme from '../../../utils/theme';

const StripeContainer = ({children}) => {
  const [stripe, setStripe] = useState(null);

  useEffect(() => {
    if (!stripe && window.Stripe === undefined) {
      const script = document.createElement('script');
      script.id = 'stripe-js';
      script.async = true;
      script.src = 'https://js.stripe.com/v3/';

      script.addEventListener('load', () => {
        setStripe(window.Stripe('pk_test_Ehd6IcDhcNX5gkZAlFtWSF1q00hlbzsi2m'));
      });
      document.body.appendChild(script);
    } else if (!stripe && window.Stripe) {
      setStripe(window.Stripe('pk_test_Ehd6IcDhcNX5gkZAlFtWSF1q00hlbzsi2m'));
    }
  }, [stripe]);

  return (
    <StripeProvider stripe={stripe}>
      <Elements>
        <Container boxBackground="light-2" theme={theme}>
          {children}
        </Container>
      </Elements>
    </StripeProvider>
  );
};

storiesOf('Components/Dashboard/Checkout', module).add('all steps', () => (
  <StripeContainer>
    <Checkout
      activePlanId="essentials_monthly"
      onCheckout={action('checkout')}
      onClose={action('close')}
      plans={{
        essentials_monthly: {
          id: 'essentials_monthly',
          monthlyCost: 650,
        },
        essentials_yearly: {
          id: 'essentials_yearly',
          monthlyCost: 500,
        },
        professional_monthly: {
          id: 'professional_monthly',
          monthlyCost: 1500,
        },
        professional_yearly: {
          id: 'professional_yearly',
          monthlyCost: 1000,
        },
      }}
    />
  </StripeContainer>
  // <Container boxBackground="light-2" theme={theme}>
  //   <Layout
  //     email="steve@storybook.com"
  //     companyName="Storybook Corp"
  //     companyPlan={PLAN_IDS.TIER_1}
  //     onDisabledItemClick={() => {}}
  //   >
  //     <></>
  //   </Layout>
  // </Container>
));
