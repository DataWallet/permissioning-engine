import {useState, useEffect} from 'react';
import {useHistory, useLocation} from 'react-router';
import {createContainer} from 'unstated-next';
import {
  ONBOARDING_LANDING,
  ONBOARDING_REQUEST_TYPE,
  ONBOARDING_CONTACT_SECTIION,
  ONBOARDING_EMAIL,
  ONBOARDING_IDENTITY,
  ONBOARDING_PHONE,
  ONBOARDING_CONFIRMATION,
  ONBOARDING_CONFIRMED_EMAIL,
  ONBOARDING_PENDING_EMAIL,
  ONBOARDING_ADD_MORE,
  ONBOARDING_CONFIRM_EMAIL,
  ONBOARDING_DELETE_EMAIL,
  ONBOARDING_CONFIRMED,
} from '@datawallet/ui/components/onboarding/no-account-steps';
import {
  ONBOARDING_STEP,
  ONBOARDING_ENDED,
  ONBOARDING_ENDED_MODAL,
  ONBOARDING_TOUR_OPEN,
} from '@datawallet/constants/onboarding';

const ONBOARDING_DELAY = 1000;
export const ONBOARDING_NEXT = 'NEXT';
export const ONBOARDING_PREV = 'PREV';

export function useOnboarding() {
  const {push: redirect} = useHistory();
  const {pathname} = useLocation();
  const [tourOpen, setTourOpen] = useState(
    localStorage.getItem(ONBOARDING_TOUR_OPEN) === 'true',
  );
  const localStorageStep = localStorage.getItem(ONBOARDING_STEP);
  const [onBoardingStep, setOnBoardingStep] = useState(
    localStorageStep ? Number(localStorageStep) : 0,
  );
  const [action, setAction] = useState(null);
  const [dummyUser, setDummyUser] = useState(true);
  const [tourEnded, setTourEnded] = useState(
    localStorage.getItem(ONBOARDING_ENDED) === 'true',
  );

  const ONBOARDING_STEPS = [
    ONBOARDING_LANDING,
    ONBOARDING_CONTACT_SECTIION,
    ONBOARDING_REQUEST_TYPE,
    ONBOARDING_EMAIL,
    ONBOARDING_PHONE,
    ONBOARDING_IDENTITY,
    ONBOARDING_CONFIRMATION,
    ONBOARDING_CONFIRMED_EMAIL,
    ONBOARDING_PENDING_EMAIL,
    ONBOARDING_CONFIRM_EMAIL,
    ONBOARDING_DELETE_EMAIL,
    ONBOARDING_ADD_MORE,
    ONBOARDING_CONFIRMED,
  ];
  const skip = () => {
    setDummyUser(true);
    redirect('/confirm-identity/dummy');
    // setOnBoardingStep()
  };

  const [openTourEndedModal, setTourEndedModal] = useState(
    localStorage.getItem(ONBOARDING_ENDED_MODAL) === 'true',
  );

  useEffect(() => {
    localStorage.setItem(ONBOARDING_STEP, onBoardingStep);
  }, [onBoardingStep]);
  useEffect(() => {
    localStorage.setItem(ONBOARDING_TOUR_OPEN, tourOpen);
  }, [tourOpen]);
  useEffect(() => {
    localStorage.setItem(ONBOARDING_ENDED, tourEnded);
  }, [tourEnded]);
  useEffect(() => {
    localStorage.setItem(ONBOARDING_ENDED_MODAL, openTourEndedModal);
  }, [openTourEndedModal]);

  const prevStep = ({delay}) => {
    const prev = onBoardingStep - 1;
    setOnBoardingStep(prev);
    if (ONBOARDING_STEPS[prev].redirect) {
      setTourOpen(false);
      redirect(ONBOARDING_STEPS[prev].redirect);
      if (delay) {
        setTimeout(() => setTourOpen(true), delay);
      } else {
        setTourOpen(true);
      }
    }
    setAction(ONBOARDING_PREV);
  };

  const pauseTour = () => {
    setTourOpen(false);
    setDummyUser(false);
  };
  const startTour = ({delay}) => {
    if (
      ONBOARDING_STEPS[onBoardingStep] &&
      pathname !== ONBOARDING_STEPS[onBoardingStep].redirect
    ) {
      redirect(ONBOARDING_STEPS[onBoardingStep].redirect);
    }
    if (!onBoardingStep) {
      setOnBoardingStep(0);
      setTourEnded(false);
    }

    setDummyUser(true);
    if (delay) {
      setTimeout(() => setTourOpen(true), ONBOARDING_DELAY);
    } else {
      setTourOpen(true);
    }
  };

  const endTour = () => {
    setTourEnded(true);
    setTourEndedModal(true);
    setTourOpen(false);
    setOnBoardingStep(null);
    setDummyUser(false);
    redirect('/');
  };

  const nextStep = ({delay}) => {
    const next = onBoardingStep + 1;
    if (next >= ONBOARDING_STEPS.length) {
      return endTour();
    }
    setOnBoardingStep(next);
    if (ONBOARDING_STEPS[next].redirect) {
      setTourOpen(false);
      redirect(ONBOARDING_STEPS[next].redirect);
      if (delay) {
        setTimeout(() => setTourOpen(true), delay);
      } else {
        setTourOpen(true);
      }
    }
    return setAction(ONBOARDING_NEXT);
  };

  const closeTourEndedModal = () => {
    setTourEndedModal(false);
  };
  return {
    tourEnded,
    setTourEnded,
    onBoardingStep,
    setOnBoardingStep,
    tourOpen,
    setTourOpen,
    openTourEndedModal,
    setTourEndedModal,
    nextStep,
    prevStep,
    pauseTour,
    startTour,
    endTour,
    action,
    closeTourEndedModal,
    skip,
    dummyUser,
    ONBOARDING_STEPS,
  };
}

const Onboarding = createContainer(useOnboarding);
export default Onboarding;
