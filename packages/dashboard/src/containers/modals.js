import React, {useState, useMemo, useEffect} from 'react';
import {useLocation, useHistory} from 'react-router-dom';

import TourEnded from '@datawallet/ui/modals/dashboard/tour-ended';
import Onboarding from '@datawallet/ui/components/dashboard/onboarding';
import AdminSetup from '@datawallet/ui/modals/dashboard/quick-start';

import {REGISTRATION_INTENTS} from '@datawallet/constants/ccpa';
import OnboardingState from '../state/onboarding';
import Company from '../state/company';
import User from '../state/user';
import Subscription from '../state/subscription';
import PaymentMethods from '../state/payment-methods';
import isPaymentRequired from '../utils/payment-required';

import Billing from './settings/billing';

export default function ModalsContainer() {
  const location = useLocation();
  const {push: redirect} = useHistory();
  const {company} = Company.useContainer();
  const {subscription} = Subscription.useContainer();
  const {paymentMethods, sources} = PaymentMethods.useContainer();
  const {user, firstLogin, setFirstLogin} = User.useContainer();
  const {
    onBoardingStep,
    openTourEndedModal: shouldRenderTourEnded,
    closeTourEndedModal,
    tourOpen: shouldRenderTour,
    nextStep,
    prevStep,
    startTour,
    pauseTour,
    endTour,
    ONBOARDING_STEPS,
  } = OnboardingState.useContainer();

  const shouldRenderAdminSetup = useMemo(
    () =>
      firstLogin &&
      company &&
      user.registrationInitialIntent === REGISTRATION_INTENTS.TRIAL,
    [company, firstLogin, user.registrationInitialIntent],
  );

  useEffect(() => {
    if (
      firstLogin &&
      user.registrationInitialIntent === REGISTRATION_INTENTS.PURCHASE
    ) {
      redirect('/settings/billing');
      setFirstLogin();
    }
  }, [firstLogin, redirect, setFirstLogin, user.registrationInitialIntent]);

  const [isModalClosedManually, setIsModalClosedManually] = useState(false);
  const shouldRenderPaymentModal = useMemo(
    () =>
      isModalClosedManually
        ? false
        : !location.pathname.startsWith('/settings/billing') &&
          isPaymentRequired({
            authenticated: true,
            company,
            subscription,
            paymentMethods,
            sources,
          }),
    [
      isModalClosedManually,
      location.pathname,
      company,
      subscription,
      paymentMethods,
      sources,
    ],
  );

  const modalToRender = useMemo(() => {
    if (shouldRenderTour) {
      return (
        <Onboarding
          isOpen
          onRequestClose={pauseTour}
          steps={ONBOARDING_STEPS}
          nextStep={nextStep}
          prevStep={prevStep}
          startAt={onBoardingStep || 0}
          goToStep={onBoardingStep}
          disableInteraction={false}
          endTour={endTour}
        />
      );
    }
    if (shouldRenderTourEnded) {
      return <TourEnded onDismiss={closeTourEndedModal} />;
    }
    if (shouldRenderPaymentModal) {
      return (
        <Billing
          presentation="modal"
          onClose={() => setIsModalClosedManually(true)}
        />
      );
    }
    if (shouldRenderAdminSetup) {
      return (
        <AdminSetup
          onDismiss={setFirstLogin}
          onTakeTour={() => {
            setFirstLogin();
            startTour();
          }}
        />
      );
    }

    return null;
  }, [
    ONBOARDING_STEPS,
    closeTourEndedModal,
    endTour,
    nextStep,
    onBoardingStep,
    pauseTour,
    prevStep,
    setFirstLogin,
    shouldRenderAdminSetup,
    shouldRenderPaymentModal,
    shouldRenderTour,
    shouldRenderTourEnded,
    startTour,
  ]);

  return modalToRender;
}
