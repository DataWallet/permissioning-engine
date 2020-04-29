import React from 'react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import Checkout, {
  CHOOSE_PLAN,
  CHOOSE_PAYMENT_AND_FILL,
  REVIEW_PLAN_AND_PAYMENT,
  PAYMENT_SCREEN,
} from '@datawallet/ui/components/dashboard/checkout';
import {STRIPE_PLAN_IDS, PLAN_PERIODS} from '@datawallet/constants/ccpa';
import theme from '../../../utils/theme';
import StoryPaymentProvider from '../../../utils/story-payment-provider';

const MAGIC_DATE = 1584981501033; // 23rd march 2020
const ONE_DAY = 24 * 60 * 60 * 1000;

const startDate = new Date(
  MAGIC_DATE + new Date(0).getTimezoneOffset() * 60 * 1000,
).toISOString();
const currentPeriodEnd = new Date(
  MAGIC_DATE + 365 * ONE_DAY + new Date(0).getTimezoneOffset() * 60 * 1000,
).toISOString();

storiesOf('Components/Dashboard/Checkout', module)
  .addDecorator(StoryPaymentProvider())
  .add('all steps', () => (
    <Container boxBackground="light-1" theme={theme} pad="xlarge">
      <Checkout
        onCheckout={async () => {
          action('checkout - start')();
          await new Promise(resolve => setTimeout(resolve, 2000));
          action('checkout - end')();
        }}
        onClose={action('close')}
        plans={{
          essentials_monthly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY,
            monthlyCost: 650,
          },
          essentials_yearly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            monthlyCost: 500,
          },
          professional_monthly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY,
            monthlyCost: 1500,
          },
          professional_yearly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY,
            monthlyCost: 1000,
          },
        }}
        subscription={{
          planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
          status: 'trialing',
          currentPeriodEnd,
          startDate,
        }}
        allSteps={[
          CHOOSE_PLAN,
          CHOOSE_PAYMENT_AND_FILL,
          REVIEW_PLAN_AND_PAYMENT,
          PAYMENT_SCREEN,
        ]}
      />
    </Container>
  ))
  .add('summary with yearly plan and card - will succeed', () => (
    <Container boxBackground="light-1" theme={theme} pad="xlarge">
      <Checkout
        onCheckout={async () => {
          action('checkout - start')();
          await new Promise(resolve => setTimeout(resolve, 2000));
          action('checkout - end')();
        }}
        onClose={action('close')}
        plans={{
          essentials_monthly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY,
            monthlyCost: 650,
          },
          essentials_yearly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            monthlyCost: 500,
          },
          professional_monthly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY,
            monthlyCost: 1500,
          },
          professional_yearly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY,
            monthlyCost: 1000,
          },
        }}
        subscription={{
          planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
          status: 'trialing',
          currentPeriodEnd,
          startDate,
        }}
        paymentMethods={[
          {
            billingDetails: {
              name: 'Luke Skywalker',
            },
            card: {
              last4: '1234',
              exp_month: 1,
              exp_year: 2023,
            },
          },
        ]}
        allSteps={[REVIEW_PLAN_AND_PAYMENT, PAYMENT_SCREEN]}
      />
    </Container>
  ))
  .add('summary with monthly plan and card', () => (
    <Container boxBackground="light-1" theme={theme} pad="xlarge">
      <Checkout
        onCheckout={async () => {
          action('checkout - start')();
          await new Promise(resolve => setTimeout(resolve, 2000));
          action('checkout - end')();
        }}
        onClose={action('close')}
        plans={{
          essentials_monthly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY,
            monthlyCost: 650,
          },
          essentials_yearly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            monthlyCost: 500,
          },
          professional_monthly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY,
            monthlyCost: 1500,
          },
          professional_yearly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY,
            monthlyCost: 1000,
          },
        }}
        subscription={{
          planId: STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY,
          status: 'active',
          currentPeriodEnd,
          startDate,
        }}
        paymentMethods={[
          {
            billingDetails: {
              name: 'Luke Skywalker',
            },
            card: {
              last4: '1234',
              exp_month: 1,
              exp_year: 2023,
            },
          },
        ]}
        allSteps={[REVIEW_PLAN_AND_PAYMENT, PAYMENT_SCREEN]}
      />
    </Container>
  ))
  .add('summary with yearly plan and estimated monthly cost', () => (
    <Container boxBackground="light-1" theme={theme} pad="xlarge">
      <Checkout
        onCheckout={async () => {
          action('checkout - start')();
          await new Promise(resolve => setTimeout(resolve, 2000));
          action('checkout - end')();
        }}
        onClose={action('close')}
        plans={{
          essentials_monthly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY,
            monthlyCost: 100,
          },
          essentials_yearly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            monthlyCost: 100 / 12,
          },
          professional_monthly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY,
            monthlyCost: 150,
          },
          professional_yearly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY,
            monthlyCost: 150 / 12,
          },
        }}
        subscription={{
          planId: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
          status: 'active',
          currentPeriodEnd,
          startDate,
        }}
        paymentMethods={[
          {
            billingDetails: {
              name: 'Luke Skywalker',
            },
            card: {
              last4: '1234',
              exp_month: 1,
              exp_year: 2023,
            },
          },
        ]}
        allSteps={[REVIEW_PLAN_AND_PAYMENT, PAYMENT_SCREEN]}
      />
    </Container>
  ))
  .add('summary with bank - will error', () => (
    <Container boxBackground="light-1" theme={theme} pad="xlarge">
      <Checkout
        onCheckout={async () => {
          action('checkout - start')();
          await new Promise(resolve => setTimeout(resolve, 2000));
          throw new Error('This is a test error from storybook');
        }}
        onClose={action('close')}
        plans={{
          essentials_monthly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY,
            monthlyCost: 650,
            period: PLAN_PERIODS.monthly,
          },
          essentials_yearly: {
            id: STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
            monthlyCost: 500,
            period: PLAN_PERIODS.yearly,
          },
          professional_monthly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY,
            monthlyCost: 1500,
            period: PLAN_PERIODS.monthly,
          },
          professional_yearly: {
            id: STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY,
            monthlyCost: 1000,
            period: PLAN_PERIODS.yearly,
          },
        }}
        subscription={{
          planId: STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY,
          status: 'active',
          currentPeriodEnd,
          startDate,
        }}
        sources={[{last4: '1234', bankName: 'Money Makerz Inc.'}]}
        allSteps={[REVIEW_PLAN_AND_PAYMENT, PAYMENT_SCREEN]}
      />
    </Container>
  ));
