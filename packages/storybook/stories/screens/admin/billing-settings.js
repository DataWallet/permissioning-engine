import React, {useEffect, useState} from 'react';
import {Route, useHistory} from 'react-router-dom';
import StoryRouter from 'storybook-react-router';
import {storiesOf} from '@storybook/react';
import {StripeProvider, Elements} from 'react-stripe-elements';
import BillingSettings from '@datawallet/ui/screens/admin/billing-settings';
import Container from '@datawallet/ui/components/container';
import {action} from '@storybook/addon-actions';
import theme from '../../../utils/theme';

const RoutedContainer = ({to, children}) => {
  const history = useHistory();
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

  useEffect(() => {
    history.push(to);
  }, [history, to]);

  return (
    <StripeProvider stripe={stripe}>
      <Elements>
        <Container boxBackground="light-2" theme={theme}>
          <Route path="/settings/billing/:tab?">{children}</Route>
        </Container>
      </Elements>
    </StripeProvider>
  );
};

const plans = {
  essentials_monthly: {id: '123', monthlyCost: 650},
  essentials_yearly: {id: '456', monthlyCost: 625},
  professional_monthly: {id: '789', monthlyCost: 1500},
  professional_yearly: {id: '147', monthlyCost: 1250},
};

storiesOf('Screens/Admin/Billing settings', module)
  .addDecorator(StoryRouter({}, {initialEntries: ['/settings/billing']}))
  .add('Subscription - Not allowed', () => {
    return (
      <RoutedContainer>
        <BillingSettings isUserAllowedToView={false} plans={plans} />
      </RoutedContainer>
    );
  })
  .add('No active subscription - Read-only', () => {
    return (
      <RoutedContainer>
        <BillingSettings isUserAllowedToView plans={plans} />
      </RoutedContainer>
    );
  })
  .add('No active subscription', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          company={{
            planId: '456',
          }}
          onNewSubscription={async ({paymentType, data, plan}) => {
            action('onNewSubscription')({
              paymentType,
              data,
              plan,
            });
            await new Promise(resolve => setTimeout(resolve, 3000));
            return {
              id: '123456789',
            };
          }}
        />
      </RoutedContainer>
    );
  })
  .add('Active subscription - Read-only', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToView
          plans={plans}
          company={{
            planId: '456',
          }}
          subscription={{
            type: 'card',
            cardDetails: {
              lastFour: '4111',
              expirationDate: '01/23',
              cardHolderName: 'Nicolas Brugneaux',
            },
            isExpired: false,
            isTrial: false,
          }}
        />
      </RoutedContainer>
    );
  })
  .add('Active Subscription - Card', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          company={{
            planId: '789',
          }}
          subscription={{
            type: 'card',
            cardDetails: {
              lastFour: '4111',
              expirationDate: '01/23',
              cardHolderName: 'Nicolas Brugneaux',
            },
            isExpired: false,
            isTrial: false,
          }}
          onDeleteSubscription={action('onDeleteSubscription')}
          onUpdateSubscription={async ({paymentType, data, plan}) => {
            action('onUpdateSubscription')({
              paymentType,
              data,
              plan,
            });
            await new Promise(resolve => setTimeout(resolve, 3000));
            return {
              id: '123456789',
            };
          }}
        />
      </RoutedContainer>
    );
  })
  // .add('Active Subscription - Bank account', () => {
  //   return (
  //     <RoutedContainer>
  //       <BillingSettings isUserAllowedToEdit isUserAllowedToView plans={plans} />
  //     </RoutedContainer>
  //   );
  // })
  .add('History - Not allowed', () => {
    return (
      <RoutedContainer to="/settings/billing/history">
        <BillingSettings
          company={{
            planId: '456',
          }}
          isUserAllowedToView={false}
          plans={plans}
        />
      </RoutedContainer>
    );
  })
  .add('History - Empty', () => {
    return (
      <RoutedContainer to="/settings/billing/history">
        <BillingSettings
          company={{
            planId: '456',
          }}
          isUserAllowedToEdit
          isUserAllowedToView
          invoices={[]}
          plans={plans}
        />
      </RoutedContainer>
    );
  })
  .add('History - With invoices', () => {
    return (
      <RoutedContainer to="/settings/billing/history">
        <BillingSettings
          company={{
            planId: '456',
          }}
          isUserAllowedToEdit
          isUserAllowedToView
          invoices={[{}]}
          plans={plans}
        />
      </RoutedContainer>
    );
  });
