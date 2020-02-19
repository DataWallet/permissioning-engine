import React, {useEffect, useState} from 'react';
import {useHistory} from 'react-router';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Switch, Route, Redirect} from 'react-router-dom';

import {injectIntl} from 'react-intl';

import Container from '@datawallet/ui/components/container';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Notification from '@datawallet/ui/components/notifications';
import UpgradeModal from '@datawallet/ui/modals/dashboard/upgrade';
import RegistrationSuccessful from '@datawallet/ui/screens/admin/auth/registration-successful';
import AdminSetup from '@datawallet/ui/modals/dashboard/quick-start';
import TourEnded from '@datawallet/ui/modals/dashboard/tour-ended';
import {
  ONBOARDING_STEP,
  ONBOARDING_ENDED,
  ONBOARDING_ENDED_MODAL,
} from '@datawallet/constants/onboarding';
import Onboarding, {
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
import Integrations from './containers/integrations';
import Login from './containers/auth/login';
import SignUp from './containers/auth/sign-up';
import Forgot from './containers/auth/forgot';
import Reset from './containers/auth/reset';
import Join from './containers/auth/join';
import Logout from './containers/auth/logout';
import Permissions from './containers/permissions';
import DataObjects from './containers/data-objects';
import DataSources from './containers/data-sources';
import Authentication from './state/authentication';
import User from './state/user';
import Theme from './state/theme';
import Company from './state/company';
import NotificationState from './state/notifications';

import Home from './containers/home';
import Activity from './containers/activity';
import Branding from './containers/branding';
import ListMembers from './containers/team/list-members';
import EditMember from './containers/team/edit-member';
import InviteMember from './containers/team/invite-member';
import Profile from './containers/settings/profile';
import CompanyProfile from './containers/settings/company';
import Privacy from './containers/settings/privacy';
import Developers from './containers/settings/developers';
import View from './containers/versions/view';

import Versions from './containers/versions';

function App({intl}) {
  const {
    authenticated,
    authenticating,
    authenticationError,
    login,
    logout,
    requestEmailResetLink,
    getEmailWithToken,
    resetPasswordWithToken,
    getInfoWithToken,
    onJoinWithToken,
    firstLogin,
    setFirstLogin,
    register,
  } = Authentication.useContainer();
  const {user, fetchUser, hasViewedDevelopersPage} = User.useContainer();
  const {
    apiSettings,
    fetchApiSettings,
    company,
    fetchCompany,
  } = Company.useContainer();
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
  const {notifications, clear} = NotificationState.useContainer();
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const [tourOpen, setTourOpen] = useState(false);
  const localStorageStep = localStorage.getItem(ONBOARDING_STEP);
  const [onBoardingStep, setOnBoardingStep] = useState(
    localStorageStep ? Number(localStorageStep) : null,
  );
  const [tourEnded, setTourEnded] = useState(
    // eslint-disable-next-line no-unneeded-ternary
    localStorage.getItem(ONBOARDING_ENDED) === 'true' ? true : false,
  );
  const [openTourEndedModal, setTourEndedModal] = useState(
    // eslint-disable-next-line no-unneeded-ternary
    localStorage.getItem(ONBOARDING_ENDED_MODAL) === 'true' ? true : false,
  );
  const {push: redirect} = useHistory();
  useEffect(() => {
    if (authenticated) {
      fetchUser();
    }
  }, [authenticated, fetchUser]);
  useEffect(() => {
    localStorage.setItem(ONBOARDING_STEP, onBoardingStep);
  }, [onBoardingStep]);
  // useEffect(() => {
  // localStorage.setItem(ONBOARDING_STEP, onBoardingStep || 0);
  // if (onBoardingStep > 6 && !openTourEndedModal) {
  // setTourEndedModal(true);
  // redirect('/settings/developers/snippet');
  // localStorage.setItem(ONBOARDING_ENDED_MODAL, true);
  // }
  // }, [onBoardingStep, redirect, openTourEndedModal]);
  useEffect(() => {
    localStorage.setItem(ONBOARDING_ENDED, tourEnded);
  }, [tourEnded]);
  // useEffect(() => {
  // if (
  // onBoardingStep &&
  // onBoardingStep <= 6 &&
  // pathname !== ONBOARDING_STEPS[onBoardingStep].redirect &&
  // tourOpen
  // ) {
  // redirect(ONBOARDING_STEPS[onBoardingStep].redirect);
  // }
  // }, [onBoardingStep, pathname, ONBOARDING_STEPS, tourOpen, redirect]);

  useEffect(() => {
    if (!company) {
      fetchCompany();
      fetchApiSettings();
    }
  }, [fetchCompany, company, fetchApiSettings, apiSettings]);

  const withLayout = Component => {
    return props => {
      return (
        <Layout
          email={user && user.email}
          company={company}
          hasViewedDevelopersPage={hasViewedDevelopersPage}
          companyApiSettings={apiSettings}
          onDisabledItemClick={() => setShowUpgradeModal(true)}
          startTour={() => {
            redirect(ONBOARDING_STEPS[onBoardingStep].redirect);
            setTimeout(() => setTourOpen(true), 1000);
          }}
          showTour={onBoardingStep <= 8 && !tourEnded && !openTourEndedModal}
        >
          <Component
            setTourOpen={setTourOpen}
            setTourEndedModal={setTourEndedModal}
            setOnBoardingStep={setOnBoardingStep}
            onBoardingStep={onBoardingStep}
            tourEnded={tourEnded}
            {...props}
          />
        </Layout>
      );
    };
  };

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
      >
        <Notification notifications={notifications} onDismiss={clear} />
        <Helmet
          title={intl.formatMessage({
            id: 'app.title',
            defaultMessage: 'CCPA Management Dashboard',
          })}
        />
        {!authenticated && (
          <Switch>
            <Route
              exact
              path="/login"
              render={() => (
                <Login
                  onLogin={login}
                  isAuthenticating={authenticating}
                  error={authenticationError}
                />
              )}
            />
            <Route
              exact
              path="/register"
              render={() => <SignUp onRegister={register} />}
            />
            <Route exact path="/registered" render={RegistrationSuccessful} />
            <Route
              exact
              path="/forgot"
              render={() => (
                <Forgot
                  onSendEmail={requestEmailResetLink}
                  isAuthenticating={authenticating}
                  error={authenticationError}
                />
              )}
            />
            <Route
              exact
              path="/reset/:resetToken"
              render={() => (
                <Reset
                  getEmailWithResetToken={getEmailWithToken}
                  isAuthenticating={authenticating}
                  onResetPassword={resetPasswordWithToken}
                />
              )}
            />
            <Route
              exact
              path="/join/:inviteToken"
              render={() => (
                <Join
                  getInfoWithInviteToken={getInfoWithToken}
                  isAuthenticating={authenticating}
                  onJoin={onJoinWithToken}
                />
              )}
            />
            <Redirect from="*" to="/login" />
          </Switch>
        )}
        {firstLogin && authenticated && company && (
          <>
            <AdminSetup
              onDismiss={() => {
                setFirstLogin(false);
                setOnBoardingStep(0);
                localStorage.setItem(ONBOARDING_STEP, 0);
                setTourOpen(true);
              }}
            />
          </>
        )}
        {openTourEndedModal && (
          <>
            <TourEnded
              onDismiss={() => {
                setTourEnded(false);
                setTourEndedModal(false);
                localStorage.setItem(ONBOARDING_ENDED, false);
                localStorage.setItem(ONBOARDING_ENDED_MODAL, false);
                setTourOpen(false);
              }}
            />
          </>
        )}
        {showUpgradeModal && (
          <UpgradeModal onDismiss={() => setShowUpgradeModal(false)} />
        )}
        {authenticated && user && (
          <Switch>
            <Route path="/request-log" component={withLayout(Home)} />
            <Route
              path="/data-mapping/permissions"
              component={withLayout(Permissions)}
            />
            <Route
              path="/data-mapping/data-objects"
              component={withLayout(DataObjects)}
            />
            <Route
              path="/data-mapping/data-sources"
              component={withLayout(DataSources)}
            />
            <Redirect
              from="/data-mapping"
              to="/data-mapping/permissions"
              exact
            />
            <Route path="/integrations" render={withLayout(Integrations)} />
            <Route exact path="/requests" render={withLayout(Activity)} />
            <Route exact path="/branding" render={withLayout(Branding)} />
            <Route exact path="/team" render={withLayout(ListMembers)} />
            <Route
              exact
              path="/team/new"
              component={withLayout(InviteMember)}
            />
            <Route
              exact
              path="/team/edit/:userId"
              component={withLayout(EditMember)}
            />
            <Redirect from="/settings" to="/settings/company" exact />
            <Route
              exact
              path="/settings/account"
              render={withLayout(Profile)}
            />
            <Route
              exact
              path="/settings/privacy"
              render={withLayout(Privacy)}
            />
            <Route
              exact
              path="/settings/company"
              render={withLayout(CompanyProfile)}
            />
            <Route
              exact
              path="/settings/developers/:tab?"
              render={withLayout(Developers)}
            />
            <Redirect from="/deploy" to="/deploy/new" exact />
            <Route
              exact
              path="/deploy/versions/:id"
              render={withLayout(View)}
            />
            <Route path="/deploy/:tab" render={withLayout(Versions)} />
            <Route
              path="/logout"
              component={() => <Logout onLoad={logout} />}
            />
            <Redirect from="*" to="/request-log" />
          </Switch>
        )}
        {Number(onBoardingStep) >= 0 && (
          <Onboarding
            onRequestClose={() => setTourOpen(false)}
            isOpen={tourOpen}
            steps={ONBOARDING_STEPS}
            nextStep={() => {
              const nextStep = onBoardingStep + 1;
              setOnBoardingStep(nextStep);
              if (ONBOARDING_STEPS[nextStep].redirect)
                redirect(ONBOARDING_STEPS[nextStep].redirect);
            }}
            prevStep={() => {
              const prevStep = onBoardingStep - 1;
              setOnBoardingStep(prevStep);
              if (ONBOARDING_STEPS[prevStep].redirect)
                redirect(ONBOARDING_STEPS[prevStep].redirect);
            }}
            rounded={5}
            startAt={onBoardingStep || 0}
            goToStep={onBoardingStep}
            disableInteraction={false}
          />
        )}
      </Container>
    </HelmetProvider>
  );
}

export default injectIntl(App);
