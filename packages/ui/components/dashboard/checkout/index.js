import React, {useState, useEffect, useCallback} from 'react';
import * as R from 'ramda';
import PropTypes from 'prop-types';
import {Box, Tabs, Text, Heading, Markdown} from 'grommet';
import addYears from 'date-fns/addYears';
import addMonths from 'date-fns/addMonths';
import format from 'date-fns/format';

import {
  PLAN_IDS,
  isUpgrade,
  PLAN_PERIODS,
  STRIPE_PLAN_IDS,
} from '@datawallet/constants/ccpa';

import roundWithPrecision from '@datawallet/common/shared/round-precision';
import {SALES_EMAIL} from '@datawallet/constants/contact';
import FormattedText from '../../formatted-text';
import Toggle from '../../toggle';
import {TabWrapper, Tab} from '../../tabs';
import CardForm from './card-form';
import AccountForm from './bank-account-form';
import ProBadge from '../pro-badge';
import Spinner from '../../spinner';
import AnimatedCheckmark from '../../animated-checkmark';
import Button from '../../button';
import ReviewCardData from './review-card-data';
import ReviewAccountData from './review-bank-account-data';
import ToSAndPrivacyCheckbox from '../../tos-privacy-checkbox';
import ExternalLink from '../../external-link';

const TEST_ID = 'checkout';

const formatter = Intl.NumberFormat('en-US');
function SelectTiers({
  activePlanId,
  selectedPlan,
  onSelectPlan,
  onChangePeriod,
  plans,
}) {
  const periodWord =
    selectedPlan.period === PLAN_PERIODS.yearly ? 'ANNUALLY' : 'MONTHLY';
  const plansArray = R.values(plans);
  const relevantPlans = R.filter(
    ({period}) => period === selectedPlan.period,
    plansArray,
  );
  const essentialPlan = R.find(
    ({tier}) => tier === PLAN_IDS.TIER_1,
    relevantPlans,
  );
  const professionalPlan = R.find(
    ({tier}) => tier === PLAN_IDS.TIER_2,
    relevantPlans,
  );

  const activePlan = R.find(({id}) => id === activePlanId, plansArray);
  const isCustomPlan = activePlan && R.not(activePlan.tier);

  if (activePlan && (isCustomPlan || activePlan.tier === PLAN_IDS.TIER_2)) {
    return (
      <Box pad={{horizontal: 'large'}} gap="medium">
        <Box
          direction="row"
          align="center"
          justify="center"
          gap="medium"
          pad={{top: 'medium'}}
        >
          <Text>
            You are currently on a{' '}
            {isCustomPlan ? 'custom enterprise' : 'professional'} plan. Please{' '}
            <ExternalLink href={`mailto:${SALES_EMAIL}`}>
              contact the support
            </ExternalLink>{' '}
            to change it or if you have any questions.
          </Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box pad={{horizontal: 'large'}} gap="medium">
      <Box
        direction="row"
        align="center"
        justify="center"
        gap="medium"
        pad={{top: 'medium'}}
      >
        <Text>Monthly</Text>
        <Toggle
          checked={selectedPlan.period === PLAN_PERIODS.yearly}
          onChange={() =>
            onChangePeriod(
              selectedPlan.period === PLAN_PERIODS.yearly
                ? PLAN_PERIODS.monthly
                : PLAN_PERIODS.yearly,
            )
          }
        />
        <Text>Yearly</Text>
      </Box>
      <Box direction="row" gap="large">
        <Box
          basis="50%"
          focusIndicator={false}
          onClick={() => onSelectPlan(PLAN_IDS.TIER_1)}
          background={
            selectedPlan.tier === PLAN_IDS.TIER_1 ? 'light-3' : 'transparent'
          }
          border={{
            color:
              selectedPlan.tier === PLAN_IDS.TIER_1 ? 'primary' : 'transparent',
            size: '2px',
          }}
          round="small"
          pad="medium"
        >
          <Box direction="row" gap="medium" align="center">
            <Text weight={500}>Essentials</Text>
            {activePlanId === essentialPlan.id && <ProBadge text="ACTIVE" />}
          </Box>
          <Box gap="small" pad={{top: 'medium'}}>
            <Text>
              ${formatter.format(essentialPlan.monthlyCost)}/month
              <Text color="dark-2">
                <i>
                  {' '}
                  (${formatter.format(essentialPlan.monthlyCost * 12)}/year)
                </i>
              </Text>
            </Text>
            <Text>BILLED {periodWord}</Text>
          </Box>
        </Box>
        <Box
          basis="50%"
          focusIndicator={false}
          // NOTE: reenable this
          // NOTE when reenable-ing, check TODOs in this file and elsewhere
          // onClick={() => onSelectPlan(PLAN_IDS.TIER_2)}
          background={
            selectedPlan.tier === PLAN_IDS.TIER_2 ? 'light-3' : 'transparent'
          }
          border={{
            color:
              selectedPlan.tier === PLAN_IDS.TIER_2 ? 'primary' : 'transparent',
            size: '2px',
          }}
          round="small"
          pad="medium"
        >
          <Box direction="row" gap="medium" align="center">
            <Text weight={500} color="dark-2">
              Professional
            </Text>
            {activePlanId === professionalPlan.id ? (
              <ProBadge text="ACTIVE" />
            ) : (
              <a href={`mailto:${SALES_EMAIL}`}>
                {/* NOTE: remove this */}
                <ProBadge text="CONTACT US" />
              </a>
            )}
          </Box>
          <Box gap="small" pad={{top: 'medium'}}>
            <Text color="dark-2">
              ${formatter.format(professionalPlan.monthlyCost)}/month
              <Text color="dark-2">
                <i>
                  {' '}
                  (${formatter.format(professionalPlan.monthlyCost * 12)}/year)
                </i>
              </Text>
            </Text>
            <Text color="dark-2">BILLED {periodWord}</Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export const PlanProp = {
  id: PropTypes.string,
  monthlyCost: PropTypes.number,
  nickname: PropTypes.string,
  period: PropTypes.string,
  tier: PropTypes.string,
};

SelectTiers.defaultProps = {
  activePlanId: null,
};
SelectTiers.propTypes = {
  activePlanId: PropTypes.string,
  selectedPlan: PropTypes.shape(PlanProp).isRequired,
  onSelectPlan: PropTypes.func.isRequired,
  onChangePeriod: PropTypes.func.isRequired,
  plans: PropTypes.shape({
    essentials_monthly: PropTypes.shape(PlanProp),
    essentials_yearly: PropTypes.shape(PlanProp),
    professional_monthly: PropTypes.shape(PlanProp),
    professional_yearly: PropTypes.shape(PlanProp),
  }).isRequired,
};

export const PAYMENT_TYPES = {
  CARD: 'card',
  BANK: 'bank',
};

export const CHOOSE_PLAN = 1;
export const CHOOSE_PAYMENT_AND_FILL = 2;
export const REVIEW_PLAN_AND_PAYMENT = 3;
export const PAYMENT_SCREEN = 4;

const STEPS = [
  CHOOSE_PLAN,
  CHOOSE_PAYMENT_AND_FILL,
  REVIEW_PLAN_AND_PAYMENT,
  PAYMENT_SCREEN,
];

function stepToTitle(step, paymentMethod) {
  switch (step) {
    case CHOOSE_PLAN:
      return 'Choose a Plan';
    case CHOOSE_PAYMENT_AND_FILL:
      if (paymentMethod === PAYMENT_TYPES.CARD)
        return 'Enter your Credit Card information';
      return 'Enter your Bank Account information';
    case REVIEW_PLAN_AND_PAYMENT:
      return 'Review';
    case PAYMENT_SCREEN:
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

function stepToContinueButtonText(
  step,
  {previousPlanId, newPlanId, paymentState},
) {
  switch (step) {
    case CHOOSE_PLAN:
      return 'Choose';
    case CHOOSE_PAYMENT_AND_FILL:
      return 'Continue';
    case REVIEW_PLAN_AND_PAYMENT:
      if (!previousPlanId) {
        return 'Confirm & Pay';
      }
      if (newPlanId === previousPlanId) {
        return 'Update payment method';
      }
      return 'Update plan';
    case PAYMENT_SCREEN:
      if (paymentState.status === PAYMENT_STATUSES.PENDING) {
        return 'Processing';
      }
      return 'Close';
    default:
      return '';
  }
}

/* eslint-disable react/prop-types */
function ChoosePaymentAndFill({
  selectedPaymentType,
  onSelectPaymentType,
  cardState,
  onCardChange,
  bankState,
  onBankStateChange,
}) {
  return (
    <>
      <TabWrapper>
        <Tabs
          justify="start"
          activeIndex={selectedPaymentType === PAYMENT_TYPES.CARD ? 0 : 1}
          onActive={i =>
            onSelectPaymentType(
              i === 0 ? PAYMENT_TYPES.CARD : PAYMENT_TYPES.BANK,
            )
          }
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
              pad="medium"
            >
              <CardForm onChange={onCardChange} cardState={cardState} />
            </Box>
          </Tab>
          <Tab
            plain
            title={
              <Box
                pad={{top: 'medium'}}
                direction="row"
                gap="small"
                align="center"
              >
                Bank Account
              </Box>
            }
          >
            <Box
              border={{side: 'top', color: 'light-3'}}
              style={{position: 'relative'}}
            >
              <AccountForm
                bankState={bankState}
                onBankStateChange={onBankStateChange}
              />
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
    </>
  );
}
/* eslint-enable react/prop-types */

/* eslint-disable react/prop-types */
function ReviewPlanAndPayment({
  activePlanId,
  selectedPaymentType,
  selectedPlan,
  subscription,
  confirmedTermsAndConditions,
  onConfirmedTermsAndConditionsChange,
  paymentMethod,
  source,
}) {
  const roundedMonthly = roundWithPrecision(selectedPlan.monthlyCost, 2);
  const isEstimation = roundedMonthly !== selectedPlan.monthlyCost;
  let fragment = null;
  if (subscription) {
    const endDate = new Date(subscription.currentPeriodEnd);
    const now = new Date(subscription.startDate);

    if (
      subscription.status === 'trialing' ||
      endDate.getTime() < now.getTime() ||
      isUpgrade(activePlanId, selectedPlan.id)
    ) {
      const nextEndDate =
        selectedPlan.period === PLAN_PERIODS.yearly
          ? addYears(now, 1)
          : addMonths(now, 1);
      fragment = (
        <Box gap="small">
          <Text>
            <Text>Starts: </Text>
            <Text weight={500}>Immediately</Text>
          </Text>
          <Text>
            <Text>Renewed on: </Text>
            <Text weight={500}>{format(nextEndDate, 'd MMMM yyyy')}</Text>
          </Text>
        </Box>
      );
    } else {
      const nextEndDate =
        selectedPlan.period === PLAN_PERIODS.yearly
          ? addYears(endDate, 1)
          : addMonths(endDate, 1);
      fragment = (
        <Box gap="small">
          <Text>
            <Text>Starts: </Text>
            <Text weight={500}>{format(endDate, 'd MMMM yyyy')}</Text>
          </Text>
          <Text>
            <Text>Renewed on: </Text>
            <Text weight={500}>{format(nextEndDate, 'd MMMM yyyy')}</Text>
          </Text>
        </Box>
      );
    }
  }

  return (
    <Box
      border={{side: 'top', color: 'light-3'}}
      pad={{
        horizontal: 'large',
        top: 'large',
      }}
      flex={{shrink: 0}}
    >
      <Heading level="2">Verify your information</Heading>
      <Box align="stretch">
        <Box flex>
          <Box pad="medium" gap="small">
            <Box pad={{bottom: 'medium'}}>
              <Text size="large">Selected payment method</Text>
            </Box>
            {selectedPaymentType === PAYMENT_TYPES.CARD ? (
              <ReviewCardData
                cardHolderName={
                  (
                    paymentMethod.billingDetails ||
                    // not camelcased when coming from stripe.js
                    paymentMethod.billing_details
                  ).name
                }
                lastFourDigits={paymentMethod.card.last4}
                expirationMonth={paymentMethod.card.exp_month}
                expirationYear={paymentMethod.card.exp_year}
              />
            ) : (
              <ReviewAccountData
                last4={source.last4}
                bankName={source.bankName}
              />
            )}
          </Box>
        </Box>
        <Box flex border={{side: 'top', color: 'light-2'}}>
          <Box round="small" pad="medium" gap="small">
            <Box pad={{bottom: 'medium'}}>
              <Text size="large">Selected plan</Text>
            </Box>
            <Text>
              <Text>Plan name: </Text>
              <Text weight={500}>{selectedPlan.nickname}</Text>
            </Text>
            <Text>
              <Text>Price: </Text>
              {selectedPlan.period === PLAN_PERIODS.yearly ? (
                <>
                  <Text weight={500}>
                    ${formatter.format(selectedPlan.monthlyCost * 12)}/year
                  </Text>{' '}
                  <Text color="dark-2">
                    <i>
                      ({isEstimation ? '~' : ''}$
                      {formatter.format(
                        roundWithPrecision(selectedPlan.monthlyCost, 2),
                      )}
                      /month)
                    </i>
                  </Text>
                </>
              ) : (
                <>
                  <Text weight={500}>
                    ${formatter.format(selectedPlan.monthlyCost)}/month
                  </Text>{' '}
                  <Text color="dark-2">
                    <i>
                      (${formatter.format(selectedPlan.monthlyCost * 12)}/year)
                    </i>
                  </Text>
                </>
              )}
            </Text>
            <Text>
              <Text>Billing period: </Text>
              <Text weight={500}>
                BILLED{' '}
                {selectedPlan.period === PLAN_PERIODS.yearly
                  ? 'ANNUALLY'
                  : 'MONTHLY'}
              </Text>
            </Text>
            {fragment}
          </Box>
        </Box>
      </Box>
      <Box pad={{top: 'large', bottom: 'medium'}}>
        <ToSAndPrivacyCheckbox
          accepted={confirmedTermsAndConditions}
          onChange={onConfirmedTermsAndConditionsChange}
        />
      </Box>
      {activePlanId !== selectedPlan.id && (
        <Box pad={{bottom: 'medium'}}>
          <i>
            <FormattedText
              id="settings.billing.disclaimer"
              defaultMessage={
                isUpgrade(activePlanId, selectedPlan.id)
                  ? // TODO: Josh to fix this copy when we make tier 2 available
                    'Upon clicking the button below, you will be invoiced immediately for. A new subscription for the new plan will be created at the same instant.'
                  : 'Your new subscription will be created to start at the end of your current subscription. You will be able to keep your current subscription, and you will only be charged for your new subscription once it starts.'
              }
            />
          </i>
        </Box>
      )}
    </Box>
  );
}
/* eslint-enable react/prop-types */

/* eslint-disable react/prop-types */
function PaymentScreen({paymentState}) {
  if (paymentState.status === PAYMENT_STATUSES.PENDING) {
    return (
      <Box align="center" pad="xlarge" justify="center" flex={{shrink: 0}}>
        <Spinner color="primary" size="48px" />
      </Box>
    );
  }
  if (paymentState.status === PAYMENT_STATUSES.ERROR) {
    return (
      <Box
        align="center"
        pad="xlarge"
        justify="center"
        gap="large"
        flex={{shrink: 0}}
      >
        <FormattedText
          id="settings.billing.payment-error-message"
          defaultMessage="Something went wrong. You were **not** charged."
          as={Markdown}
        />
        <Text>(Error: {paymentState.error})</Text>
      </Box>
    );
  }

  return (
    <Box
      align="center"
      pad="xlarge"
      justify="center"
      gap="large"
      flex={{shrink: 0}}
    >
      <AnimatedCheckmark size="128px" />
      <Box align="center" gap="large">
        <FormattedText
          id="settings.billing.payment-success-message"
          size="large"
          defaultMessage="Your transaction was completed successfully."
        />
        <FormattedText
          id="settings.billing.payment-transaction-id"
          defaultMessage="You may now use the Datawallet CCPA compliance dashboard and receive incoming Data Subject Requests."
          textAlign="center"
          values={{result: JSON.stringify(paymentState.result)}}
        />
      </Box>
    </Box>
  );
}
/* eslint-enable react/prop-types */

/* eslint-disable react/prop-types */
function StepBody({
  subscription,
  cardState,
  bankState,
  confirmedTermsAndConditions,
  currentStep,
  paymentState,
  paymentType,
  plans,
  selectedPlan,
  setCardState,
  setBankState,
  setConfirmedTermsAndConditions,
  setPaymentType,
  setSelectedPlanName,
  setSelectedPlanPeriod,
}) {
  const activePlanId = R.prop('planId', subscription);
  if (currentStep === CHOOSE_PLAN) {
    return (
      <Box border={{side: 'top', color: 'light-3'}} flex={{shrink: 0}}>
        <SelectTiers
          activePlanId={
            cardState.paymentMethod || bankState.source ? activePlanId : null
          }
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlanName}
          onChangePeriod={setSelectedPlanPeriod}
          plans={plans}
        />
      </Box>
    );
  }

  if (currentStep === CHOOSE_PAYMENT_AND_FILL) {
    return (
      <Box border={{side: 'top', color: 'light-3'}} flex={{shrink: 0}}>
        <ChoosePaymentAndFill
          selectedPaymentType={paymentType}
          onSelectPaymentType={setPaymentType}
          cardState={cardState}
          onCardChange={setCardState}
          bankState={bankState}
          onBankStateChange={setBankState}
        />
      </Box>
    );
  }

  if (currentStep === REVIEW_PLAN_AND_PAYMENT) {
    return (
      <ReviewPlanAndPayment
        activePlanId={
          cardState.paymentMethod || bankState.source ? activePlanId : null
        }
        selectedPlanId={selectedPlan.id}
        selectedPlan={selectedPlan}
        subscription={subscription}
        confirmedTermsAndConditions={confirmedTermsAndConditions}
        onConfirmedTermsAndConditionsChange={setConfirmedTermsAndConditions}
        selectedPaymentType={paymentType}
        paymentMethod={cardState.paymentMethod}
        source={bankState.source}
      />
    );
  }

  if (currentStep === PAYMENT_SCREEN) {
    return <PaymentScreen paymentState={paymentState} />;
  }

  return null;
}
/* eslint-enable react/prop-types */

const INITIAL_CARD_STATE = {
  complete: false,
  error: null,
  pending: false,
  paymentMethod: null,
};

const INITIAL_BANK_STATE = {
  complete: false,
  errored: false,
  pending: false,
  publicToken: null,
  accountId: null,
  source: null,
};

function Checkout({
  subscription,
  plans,
  onCheckout,
  onClose,
  allSteps,
  paymentMethods,
  sources,
}) {
  let defaultPlan = plans && plans[STRIPE_PLAN_IDS.ESSENTIALS_YEARLY];
  if (subscription) {
    const plan = R.values(plans).find(({id}) => id === subscription.planId);
    if (plan) {
      defaultPlan = plan;
    }
  }

  const [selectedPlanName, setSelectedPlanName] = useState(defaultPlan.tier);
  const [selectedPlanPeriod, setSelectedPlanPeriod] = useState(
    defaultPlan.period,
  );

  const selectedPlan = R.values(plans).find(
    ({period, tier}) =>
      tier === selectedPlanName && period === selectedPlanPeriod,
  );

  let initialPaymentType;
  if (paymentMethods && paymentMethods[0]) {
    initialPaymentType = PAYMENT_TYPES.CARD;
  } else if (sources && sources[0]) {
    initialPaymentType = PAYMENT_TYPES.BANK;
  } else {
    initialPaymentType = PAYMENT_TYPES.CARD;
  }

  const [paymentType, setPaymentType] = useState(initialPaymentType);
  const [currentStep, setCurrentStep] = useState(allSteps[0]);
  const [
    confirmedTermsAndConditions,
    setConfirmedTermsAndConditions,
  ] = useState(false);
  const [paymentState, setPaymentState] = useState({
    status: PAYMENT_STATUSES.PENDING,
    error: null,
    result: null,
  });
  const [cardState, setCardState] = useState({
    ...INITIAL_CARD_STATE,
    paymentMethod: paymentMethods && paymentMethods[0],
  });
  const [bankState, setBankState] = useState({
    ...INITIAL_BANK_STATE,
    source: sources && sources[0],
  });

  useEffect(() => {
    if (!cardState.paymentMethod && paymentMethods && paymentMethods.length) {
      setCardState({
        ...INITIAL_CARD_STATE,
        paymentMethod: paymentMethods && paymentMethods[0],
      });
      setPaymentType(PAYMENT_TYPES.CARD);
    }
  }, [cardState.paymentMethod, paymentMethods]);

  useEffect(() => {
    if (!bankState.source && sources && sources.length) {
      setBankState({
        ...INITIAL_CARD_STATE,
        source: sources && sources[0],
      });
      setPaymentType(PAYMENT_TYPES.BANK);
    }
  }, [bankState.source, sources]);

  const handlePayClick = useCallback(async () => {
    if (!confirmedTermsAndConditions) {
      return;
    }

    setPaymentState({
      status: PAYMENT_STATUSES.PENDING,
      error: null,
      result: null,
    });
    setCurrentStep(PAYMENT_SCREEN);

    try {
      const result = await onCheckout({
        paymentType,
        data: paymentType === PAYMENT_TYPES.CARD ? cardState : bankState,
        planName: selectedPlan.nickname,
        plan: selectedPlan,
      });

      setPaymentState({
        status: PAYMENT_STATUSES.SUCCESS,
        error: null,
        result,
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
    onCheckout,
    paymentType,
    selectedPlan,
  ]);

  const currentStepIndex = allSteps.indexOf(currentStep);
  function handleStepChange(direction) {
    if (direction === 'next') {
      if (currentStep === REVIEW_PLAN_AND_PAYMENT) {
        handlePayClick();
      } else if (currentStep === PAYMENT_SCREEN) {
        onClose();
      } else {
        setCurrentStep(allSteps[currentStepIndex + 1]);
      }
    } else if (direction === 'prev') {
      if (currentStep === CHOOSE_PLAN) {
        onClose();
      } else if (currentStep === PAYMENT_SCREEN) {
        setCurrentStep(allSteps[0]);
      } else if (currentStepIndex === 0) {
        onClose();
      } else {
        setCurrentStep(allSteps[currentStepIndex - 1]);
      }
    }
  }

  useEffect(() => {
    setConfirmedTermsAndConditions(false);
  }, [currentStep]);

  let canContinue = false;
  const isUnpaid =
    (!paymentMethods || !paymentMethods.length) &&
    (!sources || !sources.length);

  if (currentStep === CHOOSE_PLAN) {
    const hasSelectedPlan = Boolean(selectedPlanName && selectedPlanPeriod);
    const isDifferentPlan =
      !subscription || subscription.planId !== selectedPlan.id;

    canContinue = hasSelectedPlan && (isUnpaid || isDifferentPlan);
  } else if (currentStep === CHOOSE_PAYMENT_AND_FILL) {
    canContinue = Boolean(
      paymentType === PAYMENT_TYPES.CARD
        ? cardState.complete
        : bankState.complete,
    );
  } else if (currentStep === REVIEW_PLAN_AND_PAYMENT) {
    canContinue = confirmedTermsAndConditions;
  } else if (currentStep === PAYMENT_SCREEN) {
    canContinue = paymentState.status !== PAYMENT_STATUSES.PENDING;
  }

  return (
    <Box>
      <Box
        pad={{horizontal: 'large', bottom: 'small'}}
        direction="row"
        justify="between"
        flex={{shrink: 0}}
      >
        <Text size="large">{`${currentStepIndex + 1}. ${stepToTitle(
          currentStep,
          paymentType,
        )}`}</Text>
      </Box>
      <StepBody
        subscription={subscription}
        cardState={cardState}
        bankState={bankState}
        confirmedTermsAndConditions={confirmedTermsAndConditions}
        currentStep={currentStep}
        paymentState={paymentState}
        paymentType={paymentType}
        plans={plans}
        selectedPlan={selectedPlan}
        setSelectedPlanName={setSelectedPlanName}
        setSelectedPlanPeriod={setSelectedPlanPeriod}
        setCardState={setCardState}
        setBankState={setBankState}
        setConfirmedTermsAndConditions={setConfirmedTermsAndConditions}
        setPaymentType={setPaymentType}
      />
      <Box
        border={{side: 'top', color: 'light-3'}}
        pad={{horizontal: 'large', bottom: 'large'}}
        margin={{top: 'small'}}
        flex={{shrink: 0}}
      >
        <Box
          direction="row"
          pad={{top: 'medium'}}
          align="center"
          justify="between"
        >
          <Button
            style={{minWidth: '160px'}}
            pad={{horizontal: 'large'}}
            outline
            disabled={currentStep === PAYMENT_SCREEN}
            label={
              <Text color="dark-2" size="large">
                {currentStepIndex > 0 ? 'Back' : 'Cancel'}
              </Text>
            }
            testId={`${TEST_ID}-cancel-btn`}
            onClick={() => handleStepChange('prev')}
          />
          <Button
            disabled={!canContinue}
            style={{minWidth: '160px'}}
            pad={{horizontal: 'large'}}
            onClick={() => handleStepChange('next')}
            background="primary"
            label={
              <Text color="white" size="large">
                {stepToContinueButtonText(currentStep, {
                  previousPlanId: isUnpaid
                    ? null
                    : R.prop('planId', subscription),
                  newPlanId: selectedPlan.id,
                  paymentState,
                })}
              </Text>
            }
            testId={`${TEST_ID}-confirm-btn`}
          />
        </Box>
      </Box>
    </Box>
  );
}

Checkout.defaultProps = {
  subscription: null,
  allSteps: STEPS,
  paymentMethods: [],
  sources: [],
};

Checkout.propTypes = {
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
  onCheckout: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  plans: PropTypes.shape({
    essentials_monthly: PropTypes.shape(PlanProp),
    essentials_yearly: PropTypes.shape(PlanProp),
    professional_monthly: PropTypes.shape(PlanProp),
    professional_yearly: PropTypes.shape(PlanProp),
  }).isRequired,
  allSteps: PropTypes.arrayOf(PropTypes.oneOf(STEPS)),
  paymentMethods: PropTypes.arrayOf(PropTypes.object),
  sources: PropTypes.arrayOf(PropTypes.object),
};

export default Checkout;
