import React, {useState} from 'react';
import * as R from 'ramda';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import format from 'date-fns/format';
import styled from 'styled-components';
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

const BgBox = styled(Box)`
  position: absolute;
  opacity: 0.1;
  z-index: 0;
  pointer-events: none;
  width: 100%;
  height: 100%;
  top: 0;
  right: 0;
`;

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

const formatter = Intl.NumberFormat('en-US');
function Active({
  onUpdateSubscription,
  onCancelSubscriptionRenewal,
  onResumeAutoRenewal,
  isUserAllowedToEdit,
  plans,
  subscription,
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

  let currentPlan = Object.entries(plans).find(
    ([, {id}]) => id === R.prop('planId', subscription),
  );
  if (!currentPlan) {
    currentPlan = ['essentials_yearly', plans.essentials_yearly];
  }

  const [planFullName, plan] = currentPlan;
  const [planName, planPeriod] = planFullName.split('_');
  const periodWord = planPeriod === 'yearly' ? 'annually' : 'monthly';
  const unpaid =
    (!paymentMethods || !paymentMethods.length) &&
    (!sources || !sources.length);

  let startDateStr;
  let nextDateStr;
  const startDate =
    subscription && subscription.startDate && new Date(subscription.startDate);
  if (startDate) {
    const FORMAT = 'MMMM, do yyyy';
    startDateStr = format(startDate, FORMAT);
    nextDateStr = format(new Date(subscription.currentPeriodEnd), FORMAT);
  }
  const isAutoRenewed = subscription && !subscription.cancelAtPeriodEnd;
  return (
    <>
      <Box>
        {!unpaid && (
          <Box style={{position: 'relative'}}>
            <BgBox background="primary" fill />
            <Box
              pad={{horizontal: 'large', vertical: 'medium'}}
              justify="between"
              align="center"
              direction="row"
            >
              <Box gap="small">
                <FormattedText
                  id="active-sub-created-at"
                  defaultMessage="Created at {startDateStr}."
                  color="dark-2"
                  size="medium"
                  values={{
                    startDateStr,
                  }}
                />
                <FormattedText
                  id={
                    isAutoRenewed
                      ? 'active-sub-auto-renewal'
                      : 'active-sub-scheduled-end'
                  }
                  defaultMessage={
                    isAutoRenewed
                      ? 'Will be renewed on {nextDateStr}.'
                      : 'Will end on {nextDateStr}.'
                  }
                  color="dark-2"
                  size="medium"
                  values={{
                    nextDateStr,
                  }}
                />
              </Box>
              <Box>
                {isUserAllowedToEdit &&
                  (isAutoRenewed ? (
                    <Button
                      onClick={() => setShowDeleteSubscriptionModal(true)}
                      outline
                      label={
                        <FormattedText
                          id="active-sub-schedule-cancelation"
                          defaultMessage="Cancel renewal"
                          color="dark-2"
                        />
                      }
                    />
                  ) : (
                    <Button
                      onClick={() => setShowResumeSubscriptionModal(true)}
                      outline
                      label={
                        <FormattedText
                          id="active-sub-enable auto-renewal"
                          defaultMessage="Enable auto-renewal"
                          color="dark-2"
                        />
                      }
                    />
                  ))}
              </Box>
            </Box>
          </Box>
        )}
        <Box pad={{horizontal: 'large', vertical: 'large'}} gap="medium">
          <FormattedText
            defaultMessage={
              unpaid
                ? 'Your active subscription for the {planName} plan is currently unpaid, please set-up a payment method to keep receiving DSRs.'
                : 'Your account has an active subscription for the {planName} plan, billed {periodWord} at the price of {planPrice}.'
            }
            values={{
              planName,
              periodWord,
              planPrice: `$${formatter.format(plan.monthlyCost)}/month`,
            }}
            weight={unpaid ? 500 : 400}
            id="settings.billing.active-subscription"
          />
          {!isUserAllowedToEdit && (
            <FormattedText
              defaultMessage="Unfortunately you are not allowed to input billing information. Contact an administrator if you think it's a mistake."
              id="settings.billing.active-subscription-no-edit"
            />
          )}
          {isUserAllowedToEdit && !unpaid && (
            <Box align="center" direction="row" gap="large" justify="center">
              <Button
                onClick={() =>
                  setShowCheckoutModalWithSteps([
                    CHOOSE_PLAN,
                    REVIEW_PLAN_AND_PAYMENT,
                    PAYMENT_SCREEN,
                  ])
                }
                label={
                  <FormattedText
                    defaultMessage="Change plan"
                    id="settings.billing.change-plan-btn"
                  />
                }
              />
              <Button
                onClick={() =>
                  setShowCheckoutModalWithSteps([
                    CHOOSE_PAYMENT_AND_FILL,
                    REVIEW_PLAN_AND_PAYMENT,
                    PAYMENT_SCREEN,
                  ])
                }
                label={
                  <FormattedText
                    defaultMessage="Update payment method"
                    id="settings.billing.update-payment-method-btn"
                  />
                }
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
          onConfirm={async () => {
            await onResumeAutoRenewal();
            setShowResumeSubscriptionModal(false);
          }}
        />
      )}
    </>
  );
}

Active.propTypes = {
  subscription: PropTypes.shape({
    planId: PropTypes.string,
    startDate: PropTypes.string,
    currentPeriodEnd: PropTypes.string,
    cancelAtPeriodEnd: PropTypes.bool,
  }).isRequired,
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
      plans={plans}
      paymentMethods={paymentMethods}
      sources={sources}
    />
  );
}

CurrentSubscriptionScreen.defaultProps = {
  subscription: null,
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
    startDate: PropTypes.string,
    type: PropTypes.oneOf(['card', 'account']),
    cardDetails: {
      lastFour: PropTypes.string,
      expirationDate: PropTypes.string,
      cardHolderName: PropTypes.string,
    },
    accountDetails: {
      redactedSWIFT: PropTypes.string,
      accountHolderName: PropTypes.string,
      // TODO: more inputs
    },
    isExpired: PropTypes.bool,
    isTrial: PropTypes.bool,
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
