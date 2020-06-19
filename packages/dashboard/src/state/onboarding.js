import {useState, useEffect} from 'react';
import {useHistory, useLocation} from 'react-router';
import {createContainer} from 'unstated-next';
import {
  ONBOARDING_SETTINGS_STEP,
  ONBOARDING_SETTINGS_FORM_STEP,
  ONBOARDING_INTEGRATIONS_STEP,
  ONBOARDING_SETTINGS_SAVE_STEP,
  ONBOARDING_DATA_REQUESTS_STEP,
  ONBOARDING_CONNECT_TRELLO_STEP,
  ONBOARDING_TRELLO_CREATE_BOARDS_STEP,
  ONBOARDING_DEPLOY,
  ONBOARDING_VIEW_DEPLOY,
} from '@datawallet/ui/components/dashboard/onboarding';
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
    localStorageStep ? Number(localStorageStep) : null,
  );
  const [action, setAction] = useState(null);
  const [tourEnded, setTourEnded] = useState(
    localStorage.getItem(ONBOARDING_ENDED) === 'true',
  );
  const ONBOARDING_STEPS = [
    ONBOARDING_SETTINGS_STEP,
    ONBOARDING_SETTINGS_FORM_STEP,
    ONBOARDING_SETTINGS_SAVE_STEP,
    ONBOARDING_INTEGRATIONS_STEP,
    ONBOARDING_DATA_REQUESTS_STEP,
    ONBOARDING_CONNECT_TRELLO_STEP,
    ONBOARDING_TRELLO_CREATE_BOARDS_STEP,
    ONBOARDING_VIEW_DEPLOY,
    ONBOARDING_DEPLOY,
  ];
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

  const prevStep = () => {
    const prev = Math.max(0, onBoardingStep - 1);
    setOnBoardingStep(prev);
    if (
      ONBOARDING_STEPS[prev].redirect &&
      pathname !== ONBOARDING_STEPS[prev].redirect
    ) {
      setTourOpen(false);
      redirect(ONBOARDING_STEPS[prev].redirect);
      setTimeout(() => setTourOpen(true), ONBOARDING_DELAY);
    }
    setAction(ONBOARDING_PREV);
  };
  const pauseTour = () => {
    setTourOpen(false);
  };
  const startTour = () => {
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
    setTimeout(() => setTourOpen(true), ONBOARDING_DELAY);
  };

  const endTour = () => {
    setTourEnded(true);
    setTourEndedModal(true);
    setTourOpen(false);
    setOnBoardingStep(null);
    redirect('/developers/snippet');
  };

  const closeTourEndedModal = () => {
    setTourEndedModal(false);
  };
  const nextStep = () => {
    const next = onBoardingStep + 1;
    if (next >= ONBOARDING_STEPS.length) {
      return endTour();
    }
    setOnBoardingStep(next);
    if (
      ONBOARDING_STEPS[next].redirect &&
      pathname !== ONBOARDING_STEPS[next].redirect
    ) {
      setTourOpen(false);
      redirect(ONBOARDING_STEPS[next].redirect);
      setTimeout(() => setTourOpen(true), ONBOARDING_DELAY);
    }
    return setAction(ONBOARDING_NEXT);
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
    ONBOARDING_STEPS,
  };
}

const Onboarding = createContainer(useOnboarding);
export default Onboarding;
