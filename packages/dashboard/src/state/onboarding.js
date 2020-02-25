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
  const [tourOpen, setTourOpen] = useState(false);
  const localStorageStep = localStorage.getItem(ONBOARDING_STEP);
  const [onBoardingStep, setOnBoardingStep] = useState(
    localStorageStep ? Number(localStorageStep) : null,
  );
  const [action, setAction] = useState(null);
  const [tourEnded, setTourEnded] = useState(
    // eslint-disable-next-line no-unneeded-ternary
    localStorage.getItem(ONBOARDING_ENDED) === 'true' ? true : false,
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
    // eslint-disable-next-line no-unneeded-ternary
    localStorage.getItem(ONBOARDING_ENDED_MODAL) === 'true' ? true : false,
  );

  useEffect(() => {
    localStorage.setItem(ONBOARDING_STEP, onBoardingStep);
  }, [onBoardingStep]);

  const nextStep = () => {
    const next = onBoardingStep + 1;
    setOnBoardingStep(next);
    if (ONBOARDING_STEPS[next].redirect) {
      setTourOpen(false);
      redirect(ONBOARDING_STEPS[next].redirect);
      setTimeout(() => setTourOpen(true), ONBOARDING_DELAY);
    }
    setAction(ONBOARDING_NEXT);
  };
  const prevStep = () => {
    const prev = onBoardingStep - 1;
    setOnBoardingStep(prev);
    if (ONBOARDING_STEPS[prev].redirect) {
      setTourOpen(false);
      redirect(ONBOARDING_STEPS[prev].redirect);
      setTimeout(() => setTourOpen(true), ONBOARDING_DELAY);
    }
    setAction(ONBOARDING_PREV);
  };
  const pauseTour = () => {
    setTourOpen(false);
    localStorage.setItem(ONBOARDING_TOUR_OPEN, false);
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
      localStorage.setItem(ONBOARDING_ENDED, false);
    }
    setTimeout(() => setTourOpen(true), ONBOARDING_DELAY);
    localStorage.setItem(ONBOARDING_TOUR_OPEN, true);
  };

  const endTour = () => {
    localStorage.setItem(ONBOARDING_ENDED, true);
    localStorage.setItem(ONBOARDING_STEP, null);
    localStorage.setItem(ONBOARDING_ENDED_MODAL, true);
    setTourEnded(true);
    setTourEndedModal(true);
    setTourOpen(false);
    setOnBoardingStep(0);
    redirect('/settings/developers/snippet');
  };

  const closeTourEndedModal = () => {
    setTourEndedModal(false);
    localStorage.setItem(ONBOARDING_ENDED_MODAL, false);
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
