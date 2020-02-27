import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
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
  // TODO
  // eslint-disable-next-line no-unused-vars
  onDeleteSubscription,
  isUserAllowedToEdit,
  plans,
  company,
}) {
  const [showCheckoutModalWithSteps, setShowCheckoutModalWithSteps] = useState(
    null,
  );
  const {planId} = company;
  const [planFullName, plan] = Object.entries(plans).find(
    ([, {id}]) => id === planId,
  );
  const [planName, planPeriod] = planFullName.split('_');
  const periodWord = planPeriod === 'yearly' ? 'annually' : 'monthly';

  return (
    <>
      <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
        <Box gap="medium">
          <FormattedText
            defaultMessage="Your account has an active subscription for the {planName} plan, billed {periodWord} at the price of {planPrice}."
            values={{
              planName,
              periodWord,
              planPrice: `$${formatter.format(plan.monthlyCost)}/month`,
            }}
            id="settings.billing.active-subscription"
          />
          {!isUserAllowedToEdit && (
            <FormattedText
              defaultMessage="Unfortunately you are not allowed to input billing information. Contact an administrator if you think it's a mistake."
              id="settings.billing.active-subscription-no-edit"
            />
          )}
          {isUserAllowedToEdit && (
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
        </Box>
      </Box>
      {showCheckoutModalWithSteps && (
        <CheckoutModal
          activePlanId={planId}
          onClose={() => setShowCheckoutModalWithSteps(null)}
          plans={plans}
          onCheckout={onUpdateSubscription}
          allSteps={showCheckoutModalWithSteps}
        />
      )}
    </>
  );
}

Active.propTypes = {
  company: PropTypes.shape({
    planId: PropTypes.string,
    id: PropTypes.string,
  }).isRequired,
  onDeleteSubscription: PropTypes.func.isRequired,
  onUpdateSubscription: PropTypes.func.isRequired,
  isUserAllowedToEdit: PropTypes.bool.isRequired,
  plans: PropTypes.shape({
    essentials_monthly: PropTypes.shape(PlanProp),
    essentials_yearly: PropTypes.shape(PlanProp),
    professional_monthly: PropTypes.shape(PlanProp),
    professional_yearly: PropTypes.shape(PlanProp),
  }).isRequired,
};

function CurrentSubscriptionScreen({
  company,
  onDeleteSubscription,
  onUpdateSubscription,
  onNewSubscription,
  subscription,
  isUserAllowedToEdit,
  isUserAllowedToView,
  plans,
}) {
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
      onDeleteSubscription={onDeleteSubscription}
      isUserAllowedToEdit={isUserAllowedToEdit}
      company={company}
      plans={plans}
    />
  );
}

CurrentSubscriptionScreen.defaultProps = {
  subscription: null,
};

CurrentSubscriptionScreen.propTypes = {
  company: PropTypes.shape({
    planId: PropTypes.string,
    id: PropTypes.string,
  }).isRequired,
  onDeleteSubscription: PropTypes.func.isRequired,
  onUpdateSubscription: PropTypes.func.isRequired,
  onNewSubscription: PropTypes.func.isRequired,
  subscription: PropTypes.shape({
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
};

export default CurrentSubscriptionScreen;
