import React from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Route} from 'react-router-dom';
import {injectIntl} from 'react-intl';

import Container from '@datawallet/ui/components/data-lookup/container';
import Onboarding from '@datawallet/ui/components/onboarding/index';
import TourEnded from '@datawallet/ui/modals/dashboard/tour-ended';

import OnboardingState from './state/onboarding';
import Theme from './state/theme';
import Company from './state/company';

import Home from './screens/home';
import Existing from './screens/existing';
import CheckExisting from './screens/check-existing';
import RequestForm from './screens/request-form';
import CheckEmail from './screens/check-email';
import CheckPhone from './screens/check-phone';
import ConfirmIdentity from './screens/confirm-identity';
import Wait from './screens/wait';
import SelectRequestType from './screens/select-request-type';
import SaleForm from './screens/sale';

const App = ({intl}) => {
  const {publicData} = Company.useContainer();
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;
  const companyName = publicData && publicData.name;
  const {
    onBoardingStep,
    tourOpen,
    nextStep,
    prevStep,
    pauseTour,
    endTour,
    tourEnded,
    startTour,
    openTourEndedModal,
    closeTourEndedModal,
    ONBOARDING_STEPS,
  } = OnboardingState.useContainer();

  return (
    <HelmetProvider>
      <Container
        theme={theme}
        boxBackground={{
          image: brandSettings.background.image,
          color: brandSettings.background.color,
          opacity: brandSettings.background.opacity,
        }}
        minBoxHeight="100vh"
        helpUrl={publicData && publicData.helpUrl}
        showTour={!tourEnded && !openTourEndedModal}
        tourEnded={tourEnded}
        tourOpen={tourOpen}
        startTour={() => startTour({delay: 1000})}
      >
        <Helmet
          title={intl.formatMessage(
            {
              id: 'home.title',
            },
            {companyName},
          )}
        />
        <Route exact path="/" component={Home} />

        <Route path="/existing/:email?" component={Existing} />
        <Route path="/check-existing" component={CheckExisting} />

        <Route path="/sale" component={SaleForm} />
        <Route path="/request" exact component={SelectRequestType} />
        <Route path="/request/:requestType" component={RequestForm} />
        <Route path="/check-email" component={CheckEmail} />

        {/* prettier-ignore */}
        <Route exact path="/confirm-identity/:id" component={ConfirmIdentity} />
        <Route path="/confirm-identity/:id/phone" component={CheckPhone} />

        <Route path="/wait/:requestType" component={Wait} />
        {openTourEndedModal && (
          <>
            <TourEnded
              text="Your tour of the user flow has ended"
              description=""
              onDismiss={closeTourEndedModal}
            />
          </>
        )}
        {tourOpen && (
          <Onboarding
            onRequestClose={pauseTour}
            isOpen={tourOpen}
            steps={ONBOARDING_STEPS}
            nextStep={() => nextStep({delay: 200})}
            prevStep={() => prevStep({delay: 100})}
            startAt={onBoardingStep}
            goToStep={onBoardingStep}
            endTour={endTour}
            rounded={18}
            scrollOffset={10}
            disableInteraction
          />
        )}
      </Container>
    </HelmetProvider>
  );
};

export default injectIntl(App);
