import React, {useState, useEffect, useCallback} from 'react';
import PropTypes from 'prop-types';
import {Box, Tabs} from 'grommet';
import capitalize from 'lodash/capitalize';

import {PLAN_IDS} from '@datawallet/constants/ccpa';

import Modal from '../../../modals/default-modal';
import FormattedText from '../../../components/formatted-text';
import Toggle from '../../../components/toggle';
import {TabWrapper, Tab} from '../../../components/tabs';
import CardForm from './card-form';
import AccountForm from './account-form';
import ProBadge from '../../../components/dashboard/pro-badge';
import CheckBox from '../../../components/check-box';
import Spinner from '../../../components/spinner';
import AnimatedCheckmark from '../../../components/animated-checkmark';

const formatter = Intl.NumberFormat('en-US');
function SelectTiers({
  activePlanId,
  onSelectPlanName,
  onChangePeriod,
  planName,
  planPeriod,
  plans,
}) {
  const periodWord = planPeriod === 'yearly' ? 'ANNUALLY' : 'MONTHLY';
  const essentialPlan = plans[`${PLAN_IDS.TIER_1}_${planPeriod}`];
  const professionalPlan = plans[`${PLAN_IDS.TIER_2}_${planPeriod}`];

  return (
    <Box pad={{horizontal: 'large'}} gap="medium">
      <Box direction="row" align="center" justify="center" gap="medium">
        <p>Monthly</p>
        <Toggle
          checked={planPeriod === 'yearly'}
          onChange={() =>
            onChangePeriod(planPeriod === 'yearly' ? 'monthly' : 'yearly')
          }
        />
        <p>Yearly</p>
      </Box>
      <Box direction="row" gap="large">
        <Box
          basis="50%"
          focusIndicator={false}
          onClick={() => onSelectPlanName(PLAN_IDS.TIER_1)}
          background={planName === PLAN_IDS.TIER_1 ? 'light-3' : 'transparent'}
          border={{
            color: planName === PLAN_IDS.TIER_1 ? 'primary' : 'transparent',
            size: '2px',
          }}
          round="small"
          pad="medium"
        >
          <Box direction="row" gap="medium" align="center">
            <p>Essentials</p>
            {activePlanId === essentialPlan.id && <ProBadge text="ACTIVE" />}
          </Box>
          <p>
            ${formatter.format(essentialPlan.monthlyCost)}/month BILLED{' '}
            {periodWord}
          </p>
        </Box>
        <Box
          basis="50%"
          focusIndicator={false}
          onClick={() => onSelectPlanName(PLAN_IDS.TIER_2)}
          background={planName === PLAN_IDS.TIER_2 ? 'light-3' : 'transparent'}
          border={{
            color: planName === PLAN_IDS.TIER_2 ? 'primary' : 'transparent',
            size: '2px',
          }}
          round="small"
          pad="medium"
        >
          <Box direction="row" gap="medium" align="center">
            <p>Professional</p>
            {activePlanId === professionalPlan.id && <ProBadge text="ACTIVE" />}
          </Box>
          <p>
            ${formatter.format(professionalPlan.monthlyCost)}/month BILLED{' '}
            {periodWord}
          </p>
        </Box>
      </Box>
    </Box>
  );
}

export const PlanProp = {
  id: PropTypes.string,
  monthlyCost: PropTypes.number,
};

SelectTiers.propTypes = {
  activePlanId: PropTypes.string.isRequired,
  onSelectPlanName: PropTypes.func.isRequired,
  onChangePeriod: PropTypes.func.isRequired,
  planName: PropTypes.string.isRequired,
  planPeriod: PropTypes.string.isRequired,
  plans: PropTypes.shape({
    essentials_monthly: PlanProp,
    essentials_yearly: PlanProp,
    professional_monthly: PlanProp,
    professional_yearly: PlanProp,
  }).isRequired,
};

const STEPS = {
  CHOOSE_PLAN: 1,
  CHOOSE_PAYMENT_AND_FILL: 2,
  REVIEW_PLAN_AND_PAYMENT: 3,
  PAYMENT_SCREEN: 4,
};

function stepToTitle(step, paymentMethod) {
  switch (step) {
    case STEPS.CHOOSE_PLAN:
      return 'Choose a Plan';
    case STEPS.CHOOSE_PAYMENT_AND_FILL:
      if (paymentMethod === 'card') return 'Enter your Credit Card information';
      return 'Enter your Bank Account information';
    case STEPS.REVIEW_PLAN_AND_PAYMENT:
      return 'Review';
    case STEPS.PAYMENT_SCREEN:
      return 'Subscription confirmation';
    default:
      return '';
  }
}

const PAYMENT_STATUSES = {
  SUCCESS: 'success',
  ERROR: 'error',
  PENDING: 'pending',
};

function stepToContinueButtonText(step, paymentState) {
  switch (step) {
    case STEPS.CHOOSE_PLAN:
      return 'Choose';
    case STEPS.CHOOSE_PAYMENT_AND_FILL:
      return 'Continue';
    case STEPS.REVIEW_PLAN_AND_PAYMENT:
      return 'Pay';
    case STEPS.PAYMENT_SCREEN:
      if (paymentState.status === PAYMENT_STATUSES.PENDING) {
        return 'Processing';
      }
      return 'Done';
    default:
      return '';
  }
}

function CheckoutModal({activePlanId, plans, onCheckout, onClose}) {
  let defaultPlanName = PLAN_IDS.TIER_1;
  let defaultPlanPeriod = 'yearly';
  if (activePlanId) {
    const entry = Object.entries(plans).find(
      ([, plan]) => plan.id === activePlanId,
    );
    [defaultPlanName, defaultPlanPeriod] = entry[0].split('_');
  }

  const [selectedPlanName, setSelectedPlanName] = useState(defaultPlanName);
  const [selectedPlanPeriod, setSelectedPlanPeriod] = useState(
    defaultPlanPeriod,
  );
  const [paymentType, setPaymentType] = useState('card');
  const [currentStep, setCurrentStep] = useState(STEPS.CHOOSE_PLAN);
  const [cardState, setCardState] = useState({
    complete: false,
    error: null,
    pending: false,
    paymentMethod: null,
  });
  // TODO
  // eslint-disable-next-line no-unused-vars
  const [bankState, setBankState] = useState({
    complete: false,
    errored: false,
    pending: false,
  });
  const [
    confirmedTermsAndConditions,
    setConfirmedTermsAndConditions,
  ] = useState(false);

  const [paymentState, setPaymentState] = useState({
    status: PAYMENT_STATUSES.PENDING,
    error: null,
    result: null,
  });
  const fullPlanName = `${selectedPlanName}_${selectedPlanPeriod}`;

  const handlePayClick = useCallback(async () => {
    if (!confirmedTermsAndConditions) {
      return;
    }

    setPaymentState({
      status: PAYMENT_STATUSES.PENDING,
      error: null,
      result: null,
    });
    setCurrentStep(STEPS.PAYMENT_SCREEN);

    try {
      const subscription = await onCheckout({
        paymentType,
        data: paymentType === 'card' ? cardState : bankState,
        planName: fullPlanName,
        plan: plans[fullPlanName],
      });

      setPaymentState({
        status: PAYMENT_STATUSES.SUCCESS,
        error: null,
        result: subscription,
      });
    } catch (err) {
      setPaymentState({
        status: PAYMENT_STATUSES.ERROR,
        error: err.message,
      });
    }
  }, [
    bankState,
    cardState,
    confirmedTermsAndConditions,
    fullPlanName,
    onCheckout,
    paymentType,
    plans,
  ]);

  function handleStepChange(direction, step) {
    if (direction === 'next') {
      if (step === STEPS.REVIEW_PLAN_AND_PAYMENT) {
        handlePayClick();
      } else if (step === STEPS.PAYMENT_SCREEN) {
        onClose();
      } else {
        setCurrentStep(step + 1);
      }
    } else if (direction === 'prev') {
      if (step === STEPS.CHOOSE_PLAN) {
        onClose();
      } else if (step === STEPS.PAYMENT_SCREEN) {
        setCurrentStep(1);
      } else {
        setCurrentStep(step - 1);
      }
    }
  }

  useEffect(() => {
    setConfirmedTermsAndConditions(false);
  }, [currentStep]);

  let canContinue = false;
  if (currentStep === STEPS.CHOOSE_PLAN) {
    canContinue =
      Boolean(selectedPlanName && selectedPlanPeriod) &&
      plans[fullPlanName].id !== activePlanId;
  } else if (currentStep === STEPS.CHOOSE_PAYMENT_AND_FILL) {
    canContinue = Boolean(
      paymentType === 'card' ? cardState.complete : bankState.complete,
    );
  } else if (currentStep === STEPS.REVIEW_PLAN_AND_PAYMENT) {
    canContinue = confirmedTermsAndConditions;
  } else if (currentStep === STEPS.PAYMENT_SCREEN) {
    canContinue = paymentState.status === PAYMENT_STATUSES.SUCCESS;
  }

  return (
    <Modal
      style={{
        width: 600,
      }}
      confirmText={stepToContinueButtonText(currentStep, paymentState)}
      ignoreOutClick
      disabled={!canContinue}
      cancelText={currentStep > 1 ? 'Back' : 'Cancel'}
      renderHeader={() =>
        `${currentStep}. ${stepToTitle(currentStep, paymentType)}`
      }
      onClose={onClose}
      onDismiss={() => handleStepChange('prev', currentStep)}
      onConfirm={() => handleStepChange('next', currentStep)}
      renderBody={() => {
        if (currentStep === STEPS.CHOOSE_PLAN) {
          return (
            <Box border={{side: 'top', color: 'light-3'}}>
              <SelectTiers
                activePlanId={activePlanId}
                planName={selectedPlanName}
                planPeriod={selectedPlanPeriod}
                onSelectPlanName={setSelectedPlanName}
                onChangePeriod={setSelectedPlanPeriod}
                plans={plans}
              />
            </Box>
          );
        }

        if (currentStep === STEPS.CHOOSE_PAYMENT_AND_FILL) {
          return (
            <Box border={{side: 'top', color: 'light-3'}}>
              <TabWrapper>
                <Tabs
                  justify="start"
                  activeIndex={paymentType === 'card' ? 0 : 1}
                  onActive={i => setPaymentType(i === 0 ? 'card' : 'account')}
                >
                  <Tab
                    plain
                    title={
                      <Box
                        pad={{top: 'medium'}}
                        direction="row"
                        gap="small"
                        align="center"
                      >
                        Credit Card
                      </Box>
                    }
                  >
                    <Box
                      border={{side: 'top', color: 'light-3'}}
                      style={{position: 'relative'}}
                    >
                      <CardForm onChange={setCardState} />
                    </Box>
                  </Tab>
                  <Tab
                    disabled
                    plain
                    title={
                      <Box
                        pad={{top: 'medium'}}
                        direction="row"
                        gap="small"
                        align="center"
                      >
                        Bank Account
                        <ProBadge text="SOON" />
                      </Box>
                    }
                  >
                    <Box
                      border={{side: 'top', color: 'light-3'}}
                      style={{position: 'relative'}}
                    >
                      <AccountForm />
                    </Box>
                  </Tab>
                </Tabs>
              </TabWrapper>
              <Box pad={{top: 'xlarge', horizontal: 'large'}}>
                <FormattedText
                  defaultMessage="You will not be charged yet."
                  id="settings.billing.disclaimer-no-charge"
                  color="dark-2"
                />
              </Box>
            </Box>
          );
        }

        if (currentStep === STEPS.REVIEW_PLAN_AND_PAYMENT) {
          const periodWord =
            selectedPlanPeriod === 'yearly' ? 'ANNUALLY' : 'MONTHLY';
          const plan = plans[`${selectedPlanName}_${selectedPlanPeriod}`];

          return (
            <Box
              border={{side: 'top', color: 'light-3'}}
              pad={{
                horizontal: 'large',
                top: 'large',
              }}
            >
              <Box direction="row" gap="medium" justify="between">
                <Box>
                  <FormattedText
                    defaultMessage="Verify your information"
                    id="settings.billing.verify"
                  />
                </Box>
                <Box>
                  <Box
                    background="light-3"
                    border={{color: 'light-2'}}
                    round="small"
                    pad="medium"
                  >
                    <p>Selected Plan:</p>
                    <p>{capitalize(selectedPlanName)}</p>
                    <p>
                      ${plan.monthlyCost}/month BILLED {periodWord}
                    </p>
                  </Box>
                </Box>
              </Box>
              <Box
                direction="row"
                pad={{top: 'large', bottom: 'medium'}}
                gap="medium"
                align="center"
              >
                <CheckBox
                  checked={confirmedTermsAndConditions}
                  onChange={() => setConfirmedTermsAndConditions(b => !b)}
                  size="32px"
                />
                <FormattedText
                  id="settings.billing.confirm-terms-and-conditions"
                  defaultMessage="I have read and understand the blahblablah - here be links to policy and terms"
                />
              </Box>
            </Box>
          );
        }

        if (currentStep === STEPS.PAYMENT_SCREEN) {
          if (paymentState.status === PAYMENT_STATUSES.PENDING) {
            return (
              <Box align="center" pad="xlarge" justify="center">
                <Spinner color="primary" size="48px" />
              </Box>
            );
          }
          if (paymentState.status === PAYMENT_STATUSES.ERROR) {
            return `TODO: Content for payment error`;
          }

          return (
            <Box align="center" pad="xlarge" justify="center" gap="large">
              <AnimatedCheckmark size="128px" />
              <Box gap="medium">
                <FormattedText
                  id="settings.billing.payment-success-message"
                  defaultMessage="TODO: Congratulations message"
                />
                <FormattedText
                  id="settings.billing.payment-transaction-id"
                  defaultMessage="TODO: Something something transaction id {result}"
                  values={{result: JSON.stringify(paymentState.result)}}
                />
              </Box>
            </Box>
          );
        }

        return null;
      }}
    />
  );
}

CheckoutModal.defaultProps = {
  activePlanId: null,
};

CheckoutModal.propTypes = {
  activePlanId: PropTypes.string,
  onCheckout: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  plans: PropTypes.shape({
    essentials_monthly: PropTypes.shape(PlanProp),
    essentials_yearly: PropTypes.shape(PlanProp),
    professional_monthly: PropTypes.shape(PlanProp),
    professional_yearly: PropTypes.shape(PlanProp),
  }).isRequired,
};

export default CheckoutModal;
