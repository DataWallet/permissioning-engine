import React, {useState, useEffect, useMemo, useCallback} from 'react';
import PropTypes from 'prop-types';
import * as R from 'ramda';
import {
  StripeProvider,
  Elements as StripeElements,
} from 'react-stripe-elements';
import BillingScreen from '@datawallet/ui/screens/admin/billing-settings';
import {
  PERMISSION_BILLING_READ,
  PERMISSION_BILLING_EDIT,
} from '@datawallet/common/utils/admin-dashboard-roles';
import SubscriptionUnpaidModal from '@datawallet/ui/modals/dashboard/subscription-unpaid';
import Checkout, {
  CHOOSE_PAYMENT_AND_FILL,
  REVIEW_PLAN_AND_PAYMENT,
  PAYMENT_SCREEN,
} from '@datawallet/ui/components/dashboard/checkout';
import Authentication from '../../state/authentication';
import User from '../../state/user';
import Company from '../../state/company';
import Plans from '../../state/plans';
import Subscription from '../../state/subscription';
import PaymentMethods from '../../state/payment-methods';
// import isPaymentRequired from '../../utils/payment-required';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const byId = R.pipe(R.groupBy(R.prop('id')), R.map(R.head));

function Billing({presentation, onClose}) {
  const [plansById, setPlansById] = useState(null);
  const {fetch} = Authentication.useContainer();
  const {user} = User.useContainer();
  const {company, fetchCompany} = Company.useContainer();
  const {plans, fetchPlans} = Plans.useContainer();
  const {subscription, fetchSubscription} = Subscription.useContainer();
  const {
    paymentMethods,
    fetchPaymentMethods,
    // fetchSources,
    sources,
    // deleteSource,
  } = PaymentMethods.useContainer();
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
    if (!company) {
      fetchCompany();
    }
  }, [company, fetchCompany]);

  useEffect(() => {
    if (!plans) {
      fetchPlans();
    }
  }, [fetchPlans, plans]);

  useEffect(() => {
    if (!plans) {
      return;
    }
    setPlansById(byId(plans));
  }, [plans]);

  const handleCardCheckout = useCallback(
    async ({data: {paymentMethod}}) => {
      const res = await fetch('/payment_methods', {
        method: 'POST',
        body: JSON.stringify({
          id: paymentMethod.id,
        }),
      });

      if (!res.ok) {
        throw new Error((await res.json()).error);
      }

      await sleep(6000);

      fetchSubscription();
      fetchPaymentMethods();
    },
    [fetch, fetchPaymentMethods, fetchSubscription],
  );

  const handleCheckout = useCallback(
    ({paymentType, ...opts}) => {
      if (paymentType === 'card') {
        return handleCardCheckout(opts);
      }
      throw new Error(`Unkown paymentType "${paymentType}"`, opts);
    },
    [handleCardCheckout],
  );

  const essentialsMonthly = plansById
    ? plansById[process.env.STRIPE_PLAN_ID_ESSENTIALS_MONTHLY]
    : {};
  const essentialsYearly = plansById
    ? plansById[process.env.STRIPE_PLAN_ID_ESSENTIALS_YEARLY]
    : {};
  const professionalMonthly = plansById
    ? plansById[process.env.STRIPE_PLAN_ID_PROFESSIONAL_MONTHLY]
    : {};
  const professionalYearly = plansById
    ? plansById[process.env.STRIPE_PLAN_ID_PROFESSIONAL_YEARLY]
    : {};

  const uiPlans = plansById && {
    essentials_monthly: {
      id: essentialsMonthly.id,
      monthlyCost: essentialsMonthly.amount / 100,
    },
    essentials_yearly: {
      id: essentialsYearly.id,
      monthlyCost: essentialsYearly.amount / 100 / 12,
    },
    professional_monthly: {
      id: professionalMonthly.id,
      monthlyCost: professionalMonthly.amount / 100,
    },
    professional_yearly: {
      id: professionalYearly.id,
      monthlyCost: professionalYearly.amount / 100 / 12,
    },
  };

  const children = useMemo(() => {
    if (presentation === 'screen') {
      return (
        <BillingScreen
          isUserAllowedToView={user.permissions.includes(
            PERMISSION_BILLING_READ,
          )}
          isUserAllowedToEdit={user.permissions.includes(
            PERMISSION_BILLING_EDIT,
          )}
          plans={uiPlans}
          subscription={subscription}
          paymentMethods={paymentMethods}
          sources={sources}
          onUpdateSubscription={handleCheckout}
          onNewSubscription={handleCheckout}
          onDeleteSubscription={() => console.log('TODO')}
          invoices={[]}
        />
      );
    }
    if (presentation === 'modal') {
      return (
        <SubscriptionUnpaidModal
          companyName={company && company.name}
          onDismiss={onClose}
          loading={!stripe || !uiPlans || !subscription}
        >
          <Checkout
            subscription={subscription}
            paymentMethods={paymentMethods}
            sources={sources}
            onCheckout={handleCheckout}
            onClose={onClose}
            plans={uiPlans}
            allSteps={[
              CHOOSE_PAYMENT_AND_FILL,
              REVIEW_PLAN_AND_PAYMENT,
              PAYMENT_SCREEN,
            ]}
          />
        </SubscriptionUnpaidModal>
      );
    }
    return null;
  }, [
    company,
    handleCheckout,
    onClose,
    paymentMethods,
    presentation,
    sources,
    stripe,
    subscription,
    uiPlans,
    user.permissions,
  ]);

  if (!user || !company) {
    return null;
  }

  return (
    <StripeProvider stripe={stripe}>
      <StripeElements>{children}</StripeElements>
    </StripeProvider>
  );
}

Billing.defaultProps = {
  presentation: 'screen',
  onClose: () => {},
};

Billing.propTypes = {
  presentation: PropTypes.string,
  onClose: PropTypes.func,
};

export default Billing;
