import React, {useEffect} from 'react';
import {Route, useHistory} from 'react-router-dom';
import StoryRouter from 'storybook-react-router';
import {storiesOf} from '@storybook/react';
import BillingSettings from '@datawallet/ui/screens/admin/billing-settings';
import Container from '@datawallet/ui/components/container';
import {action} from '@storybook/addon-actions';
import {STRIPE_PLAN_IDS, PLAN_PERIODS} from '@datawallet/constants/ccpa';
import theme from '../../../utils/theme';
import StoryPaymentProvider from '../../../utils/story-payment-provider';

const RoutedContainer = ({to, children}) => {
  const history = useHistory();

  useEffect(() => {
    history.push(to);
  }, [history, to]);

  return (
    <Container boxBackground="light-2" theme={theme}>
      <Route path="/settings/billing/:tab?">{children}</Route>
    </Container>
  );
};

const MAGIC_DATE = 1584981501033; // 23rd march 2020
const ONE_DAY = 24 * 60 * 60 * 1000;

const startDate = new Date(
  MAGIC_DATE + new Date(0).getTimezoneOffset() * 60 * 1000,
).toISOString();

const currentPeriodEnd = new Date(
  MAGIC_DATE + 365 * ONE_DAY + new Date(0).getTimezoneOffset() * 60 * 1000,
).toISOString();

const plans = {
  [STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY]: {
    id: STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY,
    monthlyCost: 650,
    nickname: 'Essentials Monthly',
    period: PLAN_PERIODS.monthly,
    tier: 'essentials',
  },
  [STRIPE_PLAN_IDS.ESSENTIALS_YEARLY]: {
    id: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
    monthlyCost: 625,
    nickname: 'Essentials Yearly',
    period: PLAN_PERIODS.yearly,
    tier: 'essentials',
  },
  [STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY]: {
    id: STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY,
    monthlyCost: 1500,
    nickname: 'Professional Monthly',
    period: PLAN_PERIODS.monthly,
    tier: 'professional',
  },
  [STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY]: {
    id: STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY,
    monthlyCost: 1250,
    nickname: 'Professional Yearly',
    period: PLAN_PERIODS.yearly,
    tier: 'professional',
  },
  arbitrary_stripe_id: {
    id: 'arbitrary_stripe_id',
    monthlyCost: 4201337,
    nickname: 'Enterprise Yearly',
    period: PLAN_PERIODS.yearly,
  },
};

storiesOf('Screens/Admin/Billing settings', module)
  .addDecorator(StoryRouter({}, {initialEntries: ['/settings/billing']}))
  .addDecorator(StoryPaymentProvider())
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
  .add('Active subscription - Trial - Read-only', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
            trialEnd: new Date(
              MAGIC_DATE +
                10000 * ONE_DAY +
                new Date(0).getTimezoneOffset() * 60 * 1000,
            ).toISOString(),
          }}
        />
      </RoutedContainer>
    );
  })
  .add('Active Subscription - Trial', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
            trialEnd: new Date(
              MAGIC_DATE +
                10000 * ONE_DAY +
                new Date(0).getTimezoneOffset() * 60 * 1000,
            ).toISOString(),
          }}
        />
      </RoutedContainer>
    );
  })
  .add('Active Subscription - Trial Ended', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
            trialEnd: new Date(
              MAGIC_DATE -
                2 * ONE_DAY +
                new Date(0).getTimezoneOffset() * 60 * 1000,
            ).toISOString(),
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
          subscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
          }}
          paymentMethods={[
            {
              billingDetails: {
                name: 'Darth Vader',
              },
              card: {
                last4: '4111',
                exp_month: 1,
                exp_year: 2023,
              },
            },
          ]}
        />
      </RoutedContainer>
    );
  })
  .add('Active subscription - Not auto-renewed - Read-only', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: true,
          }}
          paymentMethods={[
            {
              billingDetails: {
                name: 'Darth Vader',
              },
              card: {
                last4: '4111',
                exp_month: 1,
                exp_year: 2023,
              },
            },
          ]}
        />
      </RoutedContainer>
    );
  })
  .add('Active Subscription - Not auto-renewed - Card', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: true,
          }}
          paymentMethods={[
            {
              billingDetails: {
                name: 'Darth Vader',
              },
              card: {
                last4: '4111',
                exp_month: 1,
                exp_year: 2023,
              },
            },
          ]}
          onCancelSubscriptionRenewal={action('onCancelSubscriptionRenewal')}
          onResumeAutoRenewal={action('onResumeAutoRenewal')}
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
  .add('Active Subscription - Card', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
          }}
          paymentMethods={[
            {
              billingDetails: {
                name: 'Darth Vader',
              },
              card: {
                last4: '4111',
                exp_month: 1,
                exp_year: 2023,
              },
            },
          ]}
          onCancelSubscriptionRenewal={action('onCancelSubscriptionRenewal')}
          onResumeAutoRenewal={action('onResumeAutoRenewal')}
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
  .add('Active Subscription - Bank', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
          }}
          sources={[
            {
              last4: '6969',
              bankName: "Trustworthy Funds of 'Murica",
            },
          ]}
          onCancelSubscriptionRenewal={action('onCancelSubscriptionRenewal')}
          onResumeAutoRenewal={action('onResumeAutoRenewal')}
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
  .add('Active Subscription (Professional) - Bank', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
          }}
          sources={[
            {
              last4: '6969',
              bankName: "Trustworthy Funds of 'Murica",
            },
          ]}
          onCancelSubscriptionRenewal={action('onCancelSubscriptionRenewal')}
          onResumeAutoRenewal={action('onResumeAutoRenewal')}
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
  .add('Active Subscription (Enterprise) - Bank', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: 'arbitrary_stripe_id',
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
          }}
          sources={[
            {
              last4: '6969',
              bankName: "Trustworthy Funds of 'Murica",
            },
          ]}
          onCancelSubscriptionRenewal={action('onCancelSubscriptionRenewal')}
          onResumeAutoRenewal={action('onResumeAutoRenewal')}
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
  .add('Active Subscription - With scheduled change', () => {
    return (
      <RoutedContainer>
        <BillingSettings
          isUserAllowedToEdit
          isUserAllowedToView
          plans={plans}
          subscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: true,
          }}
          scheduledSubscription={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY,
            createdAt: new Date(
              200 * ONE_DAY + new Date(0).getTimezoneOffset() * 60 * 1000,
            ).toISOString(),
            startDate: currentPeriodEnd,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
          }}
          sources={[
            {
              last4: '6969',
              bankName: "Trustworthy Funds of 'Murica",
            },
          ]}
          onCancelSubscriptionRenewal={action('onCancelSubscriptionRenewal')}
          onResumeAutoRenewal={action('onResumeAutoRenewal')}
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
  .add('History - Not allowed', () => {
    return (
      <RoutedContainer to="/settings/billing/history">
        <BillingSettings
          company={{
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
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
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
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
            planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            startDate,
            currentPeriodEnd,
            cancelAtPeriodEnd: false,
          }}
          isUserAllowedToEdit
          isUserAllowedToView
          invoices={[
            {
              hosted_invoice_url: 'test_hosted_invoice_url1',
              invoice_pdf: 'invoice_pdf1',
              id: 'test_id1',
              status: 'paid',
              total: 420,
              created:
                new Date(
                  0 + new Date(0).getTimezoneOffset() * 60 * 1000,
                ).getTime() / 1000,
            },
            {
              hosted_invoice_url: 'test_hosted_invoice_url2',
              invoice_pdf: 'invoice_pdf2',
              id: 'test_id2',
              status: 'paid',
              total: 420,
              created:
                new Date(
                  0 + new Date(0).getTimezoneOffset() * 60 * 1000,
                ).getTime() / 1000,
            },
            {
              hosted_invoice_url: 'test_hosted_invoice_url3',
              invoice_pdf: 'invoice_pdf3',
              id: 'test_id3',
              status: 'unpaid',
              total: 420,
              created:
                new Date(
                  0 + new Date(0).getTimezoneOffset() * 60 * 1000,
                ).getTime() / 1000,
            },
          ]}
          plans={plans}
        />
      </RoutedContainer>
    );
  });
