import React, {useState, useEffect, useMemo, useCallback} from 'react';
import PropTypes from 'prop-types';
import * as R from 'ramda';
import {useParams} from 'react-router-dom';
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
  PAYMENT_TYPES,
} from '@datawallet/ui/components/dashboard/checkout';
import {STRIPE_PLAN_IDS} from '@datawallet/constants/ccpa';
import usePrevious from '@datawallet/ui/hooks/use-previous';
import Authentication from '../../state/authentication';
import User from '../../state/user';
import Company from '../../state/company';
import Plans from '../../state/plans';
import Subscription from '../../state/subscription';
import PaymentMethods from '../../state/payment-methods';
import Invoices from '../../state/invoices';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const byId = R.pipe(R.groupBy(R.prop('id')), R.map(R.head));

function Billing({presentation, onClose}) {
  const params = useParams();
  const previousTab = usePrevious(params.tab);
  const [plansById, setPlansById] = useState(null);
  const {fetch} = Authentication.useContainer();
  const {user} = User.useContainer();
  const {company, fetchCompany} = Company.useContainer();
  const {plans, fetchPlans} = Plans.useContainer();
  const {
    subscription,
    scheduledSubscription,
    fetchSubscription,
  } = Subscription.useContainer();
  const {
    invoices,
    fetchInvoices,
    clearInvoices,
    fetching: fetchingInvoices,
  } = Invoices.useContainer();
  const {
    paymentMethods,
    fetchPaymentMethods,
    fetchSources,
    sources,
    // deleteSource,
  } = PaymentMethods.useContainer();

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

  useEffect(() => {
    if (params.tab === 'history') {
      fetchInvoices();
    } else if (previousTab !== params.tab) {
      clearInvoices();
      fetchSubscription();
      fetchSources();
      fetchPaymentMethods();
    }
  }, [
    clearInvoices,
    fetchInvoices,
    fetchPaymentMethods,
    fetchSources,
    fetchSubscription,
    params.tab,
    previousTab,
  ]);

  const waitAndFetch = useCallback(
    async (timer = 6000) => {
      await sleep(timer);

      await Promise.all([
        fetchSubscription(),
        fetchSources(),
        fetchPaymentMethods(),
      ]);
    },
    [fetchPaymentMethods, fetchSources, fetchSubscription],
  );

  const handleCardCheckout = useCallback(
    async ({data: {paymentMethod}, plan}) => {
      const res = await fetch('/payment_methods', {
        method: 'POST',
        body: JSON.stringify({
          id: paymentMethod.id,
          plan,
        }),
      });

      if (!res.ok) {
        throw new Error((await res.json()).error);
      }

      await waitAndFetch();
    },
    [fetch, waitAndFetch],
  );

  const handleAccountCheckout = useCallback(
    async ({data: {publicToken, accountId}, plan}) => {
      let res;
      if (!publicToken && !accountId && plan) {
        res = await fetch('/plans', {
          method: 'POST',
          body: JSON.stringify({
            plan,
          }),
        });
      } else if (publicToken && accountId && plan) {
        res = await fetch('/sources', {
          method: 'POST',
          body: JSON.stringify({
            publicToken,
            accountId,
            plan,
          }),
        });
      } else {
        throw new Error('Something went wrong (missing plan)');
      }

      if (!res.ok) {
        throw new Error((await res.json()).error);
      }

      await waitAndFetch();
    },
    [fetch, waitAndFetch],
  );

  const handleCheckout = useCallback(
    ({paymentType, ...opts}) => {
      if (paymentType === PAYMENT_TYPES.CARD) {
        return handleCardCheckout(opts);
      }
      if (paymentType === PAYMENT_TYPES.BANK) {
        return handleAccountCheckout(opts);
      }
      throw new Error(`Unkown paymentType "${paymentType}"`, opts);
    },
    [handleAccountCheckout, handleCardCheckout],
  );

  const handleCancelRenewal = useCallback(async () => {
    const res = await fetch('/subscription', {
      method: 'DELETE',
    });

    if (!res.ok) {
      throw new Error((await res.json()).error);
    }

    await waitAndFetch(0);
  }, [fetch, waitAndFetch]);

  const handleResumeRenewal = useCallback(async () => {
    const res = await fetch('/subscription', {
      method: 'POST',
    });

    if (!res.ok) {
      throw new Error((await res.json()).error);
    }

    await waitAndFetch(0);
  }, [fetch, waitAndFetch]);

  const essentialsMonthly = plansById
    ? plansById[STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY]
    : {};
  const essentialsYearly = plansById
    ? plansById[STRIPE_PLAN_IDS.ESSENTIALS_YEARLY]
    : {};
  const professionalMonthly = plansById
    ? plansById[STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY]
    : {};
  const professionalYearly = plansById
    ? plansById[STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY]
    : {};

  console.log({essentialsMonthly, plansById, plans});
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

  const child = useMemo(() => {
    if (presentation === 'screen') {
      return (
        <BillingScreen
          isUserAllowedToView={
            user && user.permissions.includes(PERMISSION_BILLING_READ)
          }
          isUserAllowedToEdit={
            user && user.permissions.includes(PERMISSION_BILLING_EDIT)
          }
          plans={uiPlans}
          subscription={subscription}
          scheduledSubscription={scheduledSubscription}
          paymentMethods={paymentMethods}
          sources={sources}
          onUpdateSubscription={handleCheckout}
          onNewSubscription={handleCheckout}
          onCancelSubscriptionRenewal={handleCancelRenewal}
          onResumeAutoRenewal={handleResumeRenewal}
          invoices={invoices || []}
          fetchingInvoices={fetchingInvoices}
        />
      );
    }
    if (presentation === 'modal') {
      return (
        <SubscriptionUnpaidModal
          companyName={company && company.name}
          onDismiss={onClose}
          loading={!uiPlans || !subscription}
          isUserAllowedToView={
            user && user.permissions.includes(PERMISSION_BILLING_READ)
          }
          isUserAllowedToEdit={
            user && user.permissions.includes(PERMISSION_BILLING_EDIT)
          }
        >
          <Checkout
            subscription={subscription}
            scheduledSubscription={scheduledSubscription}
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
    presentation,
    scheduledSubscription,
    user,
    uiPlans,
    subscription,
    paymentMethods,
    sources,
    handleCheckout,
    handleCancelRenewal,
    handleResumeRenewal,
    invoices,
    fetchingInvoices,
    company,
    onClose,
  ]);

  if (!user || !company) {
    return null;
  }

  return child;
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
