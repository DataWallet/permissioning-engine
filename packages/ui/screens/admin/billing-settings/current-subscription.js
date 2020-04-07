import React, {useState} from 'react';
import * as R from 'ramda';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import format from 'date-fns/format';
import capitalize from 'lodash/capitalize';
import FormattedText from '../../../components/formatted-text';
import {
  PlanProp,
  CHOOSE_PLAN,
  REVIEW_PLAN_AND_PAYMENT,
  PAYMENT_SCREEN,
  CHOOSE_PAYMENT_AND_FILL,
} from '../../../components/dashboard/checkout';
import CheckoutModal from './checkout-modal';
import NotAllowed from './not-allowed';
import Button from '../../../components/button';
import Spinner from '../../../components/spinner';
import CancelSubscriptionModal from './cancel-subscription-modal';
import ResumeSubscriptionModal from './resume-subscription-renewal-modal';
import DiscardSubscriptionChangesModal from './discard-subscription-changes-modal';
import SubscriptionRow from '../../../components/dashboard/subscription-row';

function Empty({onNewSubscription, isUserAllowedToEdit, plans}) {
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  return (
    <>
      <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
        {!isUserAllowedToEdit && (
          <FormattedText
            defaultMessage="Unfortunately you are not allowed to input billing information. Contact an administrator if you think it's a mistake."
            id="settings.billing.no-subscription-no-edit"
          />
        )}
        {isUserAllowedToEdit && (
          <Box gap="medium">
            <FormattedText
              defaultMessage="You do not have an active subscription at the moment. Use the form below to set one up."
              id="settings.billing.no-subscription"
            />
            <Box align="center">
              <Button
                onClick={() => setShowCheckoutModal(true)}
                label={
                  <FormattedText
                    defaultMessage="Set-up subscription"
                    id="settings.billing.new-sub-btn"
                  />
                }
              />
            </Box>
          </Box>
        )}
      </Box>
      {showCheckoutModal && (
        <CheckoutModal
          onClose={() => setShowCheckoutModal(false)}
          plans={plans}
          onCheckout={onNewSubscription}
        />
      )}
    </>
  );
}

Empty.propTypes = {
  onNewSubscription: PropTypes.func.isRequired,
  isUserAllowedToEdit: PropTypes.bool.isRequired,
  plans: PropTypes.shape({
    essentials_monthly: PlanProp,
    essentials_yearly: PlanProp,
    professional_monthly: PlanProp,
    professional_yearly: PlanProp,
  }).isRequired,
};

function Active({
  onUpdateSubscription,
  onCancelSubscriptionRenewal,
  onResumeAutoRenewal,
  isUserAllowedToEdit,
  plans,
  subscription,
  scheduledSubscription,
  paymentMethods,
  sources,
}) {
  const [showCheckoutModalWithSteps, setShowCheckoutModalWithSteps] = useState(
    null,
  );
  const [
    showDeleteSubscriptionModal,
    setShowDeleteSubscriptionModal,
  ] = useState(false);
  const [
    showResumeSubscriptionModal,
    setShowResumeSubscriptionModal,
  ] = useState(false);
  const [
    showDiscardSubscriptionChangesModal,
    setShowDiscardSubscriptionChangesModal,
  ] = useState(false);

  let currentPlan = Object.entries(plans).find(
    ([, {id}]) => id === R.prop('planId', subscription),
  );
  if (!currentPlan) {
    currentPlan = ['essentials_yearly', plans.essentials_yearly];
  }

  const [planFullName, plan] = currentPlan;
  const [planName, planPeriod] = planFullName.split('_');
  const unpaid =
    (subscription && subscription.status === 'trialing') ||
    ((!paymentMethods || !paymentMethods.length) &&
      (!sources || !sources.length));

  let nextDateStr;
  const startDate =
    subscription && subscription.startDate && new Date(subscription.startDate);
  const FORMAT = 'MMMM, do yyyy';
  if (startDate) {
    nextDateStr = format(new Date(subscription.currentPeriodEnd), FORMAT);
  }
  const isAutoRenewed = subscription && !subscription.cancelAtPeriodEnd;

  let scheduledPlan;
  if (scheduledSubscription) {
    const scheduledPlanEntry = Object.entries(plans).find(
      ([, {id}]) => id === R.prop('planId', scheduledSubscription),
    );
    // eslint-disable-next-line prefer-destructuring
    scheduledPlan = scheduledPlanEntry[1];

    const scheduledPlanFullName = scheduledPlanEntry[0];
    const [name, period] = scheduledPlanFullName.split('_');
    scheduledPlan.name = name;
    scheduledPlan.period = period;
  }

  return (
    <>
      <Box width="100%" pad={{bottom: 'medium'}}>
        <Box>
          {scheduledSubscription && (
            <Box border={{side: 'bottom', color: 'light-3'}}>
              <SubscriptionRow
                name={`${scheduledPlan.name} ${scheduledPlan.period}`}
                isActive={false}
                startDate={new Date(subscription.currentPeriodEnd)}
                cancelAtPeriodEnd={false}
                currentPeriodEnd={
                  new Date(scheduledSubscription.currentPeriodEnd)
                }
                nextInvoice={{
                  price:
                    scheduledPlan.monthlyCost *
                    (scheduledPlan.period === 'monthly' ? 1 : 12),
                  date: new Date(subscription.currentPeriodEnd),
                }}
                readOnly
              />
            </Box>
          )}
          <Box>
            <SubscriptionRow
              name={`${planName} ${planPeriod}`}
              isActive
              isAutoRenewed={isAutoRenewed}
              scheduledUpdate={scheduledSubscription}
              trialEndDate={unpaid ? new Date(subscription.trialEnd) : null}
              startDate={new Date(subscription.startDate)}
              cancelAtPeriodEnd={subscription.cancelAtPeriodEnd}
              currentPeriodEnd={new Date(subscription.currentPeriodEnd)}
              nextInvoice={
                scheduledSubscription || !isAutoRenewed
                  ? null
                  : {
                      price:
                        plan.monthlyCost * (planPeriod === 'monthly' ? 1 : 12),
                      date: new Date(subscription.currentPeriodEnd),
                    }
              }
              onCancel={() =>
                // eslint-disable-next-line no-nested-ternary
                isAutoRenewed
                  ? setShowDeleteSubscriptionModal(true)
                  : scheduledSubscription
                  ? setShowDiscardSubscriptionChangesModal(true)
                  : setShowResumeSubscriptionModal(true)
              }
              onUpdateTier={() =>
                setShowCheckoutModalWithSteps([
                  CHOOSE_PLAN,
                  REVIEW_PLAN_AND_PAYMENT,
                  PAYMENT_SCREEN,
                ])
              }
              onUpdatePaymentMethod={() =>
                setShowCheckoutModalWithSteps([
                  CHOOSE_PAYMENT_AND_FILL,
                  REVIEW_PLAN_AND_PAYMENT,
                  PAYMENT_SCREEN,
                ])
              }
              readOnly={!isUserAllowedToEdit}
            />
          </Box>
          {!isUserAllowedToEdit && (
            <Box pad={{horizontal: 'large'}}>
              <FormattedText
                defaultMessage="Unfortunately you are not allowed to input billing information. Contact an administrator if you think it's a mistake."
                id="settings.billing.active-subscription-no-edit"
              />
            </Box>
          )}
          {isUserAllowedToEdit && unpaid && (
            <Box align="center" direction="row" gap="large" justify="center">
              <Button
                primary
                onClick={() =>
                  setShowCheckoutModalWithSteps([
                    CHOOSE_PLAN,
                    CHOOSE_PAYMENT_AND_FILL,
                    REVIEW_PLAN_AND_PAYMENT,
                    PAYMENT_SCREEN,
                  ])
                }
                label={
                  <FormattedText
                    defaultMessage="Set-up plan and payment method"
                    color="light-1"
                    id="settings.billing.setup"
                  />
                }
              />
            </Box>
          )}
        </Box>
      </Box>
      {showCheckoutModalWithSteps && (
        <CheckoutModal
          subscription={subscription}
          onClose={() => setShowCheckoutModalWithSteps(null)}
          plans={plans}
          onCheckout={onUpdateSubscription}
          allSteps={showCheckoutModalWithSteps}
          paymentMethods={paymentMethods}
          sources={sources}
        />
      )}
      {showDeleteSubscriptionModal && (
        <CancelSubscriptionModal
          endDate={nextDateStr}
          planName={capitalize(planName)}
          planPeriod={capitalize(planPeriod)}
          onDismiss={() => setShowDeleteSubscriptionModal(false)}
          onConfirm={async () => {
            await onCancelSubscriptionRenewal();
            setShowDeleteSubscriptionModal(false);
          }}
        />
      )}
      {showResumeSubscriptionModal && (
        <ResumeSubscriptionModal
          endDate={nextDateStr}
          onDismiss={() => setShowResumeSubscriptionModal(false)}
          price={
            planPeriod === 'yearly' ? plan.monthlyCost * 12 : plan.monthlyCost
          }
          planName={capitalize(planName)}
          planPeriod={capitalize(planPeriod)}
          onConfirm={async () => {
            await onResumeAutoRenewal();
            setShowResumeSubscriptionModal(false);
          }}
        />
      )}
      {showDiscardSubscriptionChangesModal && (
        <DiscardSubscriptionChangesModal
          switchDate={nextDateStr}
          onDismiss={() => setShowDiscardSubscriptionChangesModal(false)}
          price={
            planPeriod === 'yearly' ? plan.monthlyCost * 12 : plan.monthlyCost
          }
          planName={capitalize(planName)}
          planPeriod={capitalize(planPeriod)}
          scheduledPlanName={scheduledPlan && capitalize(scheduledPlan.name)}
          scheduledPlanPeriod={
            scheduledPlan && capitalize(scheduledPlan.period)
          }
          onConfirm={async () => {
            await onResumeAutoRenewal();
            setShowDiscardSubscriptionChangesModal(false);
          }}
        />
      )}
    </>
  );
}

Active.defaultProps = {
  scheduledSubscription: null,
};

Active.propTypes = {
  subscription: PropTypes.shape({
    id: PropTypes.string,
    stripeCustomerId: PropTypes.string,
    planId: PropTypes.string,
    status: PropTypes.string,
    trialEnd: PropTypes.string,
    startDate: PropTypes.string,
    latestInvoiceId: PropTypes.string,
    createdAt: PropTypes.string,
    currentPeriodEnd: PropTypes.string,
    cancelAtPeriodEnd: PropTypes.bool,
    canceledAt: PropTypes.string,
  }).isRequired,
  scheduledSubscription: PropTypes.shape({
    id: PropTypes.string,
    stripeCustomerId: PropTypes.string,
    planId: PropTypes.string,
    startDate: PropTypes.string,
    createdAt: PropTypes.string,
    currentPeriodEnd: PropTypes.string,
    cancelAtPeriodEnd: PropTypes.bool,
  }),
  onCancelSubscriptionRenewal: PropTypes.func.isRequired,
  onResumeAutoRenewal: PropTypes.func.isRequired,
  onUpdateSubscription: PropTypes.func.isRequired,
  isUserAllowedToEdit: PropTypes.bool.isRequired,
  plans: PropTypes.shape({
    essentials_monthly: PropTypes.shape(PlanProp),
    essentials_yearly: PropTypes.shape(PlanProp),
    professional_monthly: PropTypes.shape(PlanProp),
    professional_yearly: PropTypes.shape(PlanProp),
  }).isRequired,
  paymentMethods: PropTypes.arrayOf(PropTypes.object).isRequired,
  sources: PropTypes.arrayOf(PropTypes.object).isRequired,
};

function CurrentSubscriptionScreen({
  onCancelSubscriptionRenewal,
  onResumeAutoRenewal,
  onUpdateSubscription,
  onNewSubscription,
  subscription,
  scheduledSubscription,
  isUserAllowedToEdit,
  isUserAllowedToView,
  plans,
  paymentMethods,
  sources,
  loading,
}) {
  if (loading) {
    return (
      <Box align="center" pad="xlarge" justify="center">
        <Spinner color="primary" size="48px" />
      </Box>
    );
  }
  if (!isUserAllowedToView) {
    return <NotAllowed />;
  }

  if (!subscription) {
    return (
      <Empty
        onNewSubscription={onNewSubscription}
        isUserAllowedToEdit={isUserAllowedToEdit}
        plans={plans}
      />
    );
  }

  return (
    <Active
      onUpdateSubscription={onUpdateSubscription}
      onCancelSubscriptionRenewal={onCancelSubscriptionRenewal}
      onResumeAutoRenewal={onResumeAutoRenewal}
      isUserAllowedToEdit={isUserAllowedToEdit}
      subscription={subscription}
      scheduledSubscription={scheduledSubscription}
      plans={plans}
      paymentMethods={paymentMethods}
      sources={sources}
    />
  );
}

CurrentSubscriptionScreen.defaultProps = {
  subscription: null,
  scheduledSubscription: null,
  paymentMethods: [],
  sources: [],
  loading: true,
};

CurrentSubscriptionScreen.propTypes = {
  loading: PropTypes.bool,
  onCancelSubscriptionRenewal: PropTypes.func.isRequired,
  onResumeAutoRenewal: PropTypes.func.isRequired,
  onUpdateSubscription: PropTypes.func.isRequired,
  onNewSubscription: PropTypes.func.isRequired,
  subscription: PropTypes.shape({
    id: PropTypes.string,
    stripeCustomerId: PropTypes.string,
    planId: PropTypes.string,
    status: PropTypes.string,
    trialEnd: PropTypes.string,
    startDate: PropTypes.string,
    latestInvoiceId: PropTypes.string,
    createdAt: PropTypes.string,
    currentPeriodEnd: PropTypes.string,
    cancelAtPeriodEnd: PropTypes.bool,
    canceledAt: PropTypes.string,
  }),
  scheduledSubscription: PropTypes.shape({
    id: PropTypes.string,
    stripeCustomerId: PropTypes.string,
    planId: PropTypes.string,
    startDate: PropTypes.string,
    createdAt: PropTypes.string,
    currentPeriodEnd: PropTypes.string,
    cancelAtPeriodEnd: PropTypes.bool,
  }),
  isUserAllowedToEdit: PropTypes.bool.isRequired,
  isUserAllowedToView: PropTypes.bool.isRequired,
  plans: PropTypes.shape({
    essentials_monthly: PlanProp,
    essentials_yearly: PlanProp,
    professional_monthly: PlanProp,
    professional_yearly: PlanProp,
  }).isRequired,
  paymentMethods: PropTypes.arrayOf(PropTypes.object),
  sources: PropTypes.arrayOf(PropTypes.object),
};

export default CurrentSubscriptionScreen;
