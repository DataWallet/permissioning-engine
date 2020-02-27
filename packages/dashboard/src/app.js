import React, {useEffect, useState, useCallback} from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Switch, Route, Redirect, useLocation} from 'react-router-dom';

import {injectIntl} from 'react-intl';

import Container from '@datawallet/ui/components/container';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Notification from '@datawallet/ui/components/notifications';
import UpgradeModal from '@datawallet/ui/modals/dashboard/upgrade';
import RegistrationSuccessful from '@datawallet/ui/screens/admin/auth/registration-successful';
import AdminSetup from '@datawallet/ui/modals/dashboard/quick-start';
import TourEnded from '@datawallet/ui/modals/dashboard/tour-ended';
import Onboarding from '@datawallet/ui/components/dashboard/onboarding';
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
import OnboardingState from './state/onboarding';

import Home from './containers/home';
import Activity from './containers/activity';
import Branding from './containers/branding';
import ListMembers from './containers/team/list-members';
import EditMember from './containers/team/edit-member';
import InviteMember from './containers/team/invite-member';
import Profile from './containers/settings/profile';
import CompanyProfile from './containers/settings/company';
import Billing from './containers/settings/billing';
import Privacy from './containers/settings/privacy';
import Developers from './containers/settings/developers';
import View from './containers/versions/view';

import Versions from './containers/versions';
import Subscription from './state/subscription';
import PaymentMethods from './state/payment-methods';
import isPaymentRequired from './utils/payment-required';

function App({intl}) {
  const location = useLocation();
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
  const {notifications, clear} = NotificationState.useContainer();
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;
  const {subscription, fetchSubscription} = Subscription.useContainer();
  const {
    paymentMethods,
    fetchPaymentMethods,
    sources,
    fetchSources,
  } = PaymentMethods.useContainer();

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const {
    tourEnded,
    onBoardingStep,
    tourOpen,
    openTourEndedModal,
    nextStep,
    prevStep,
    startTour,
    pauseTour,
    endTour,
    closeTourEndedModal,
    ONBOARDING_STEPS,
  } = OnboardingState.useContainer();
  useEffect(() => {
    if (authenticated) {
      fetchUser();
      fetchSubscription();
      fetchPaymentMethods();
      fetchSources();
    }
  }, [
    authenticated,
    fetchUser,
    fetchSubscription,
    fetchPaymentMethods,
    fetchSources,
  ]);

  useEffect(() => {
    if (!company) {
      fetchCompany();
      fetchApiSettings();
    }
  }, [fetchCompany, company, fetchApiSettings]);
  const [isModalClosedManually, setIsModalClosedManually] = useState(false);

  const showPaymentModal = isModalClosedManually
    ? false
    : !location.pathname.startsWith('/settings/billing') &&
      isPaymentRequired({
        authenticated,
        company,
        subscription,
        paymentMethods,
        sources,
      });

  const withLayout = useCallback(
    Component => {
      return props => {
        return (
          <Layout
            email={user && user.email}
            company={company}
            hasViewedDevelopersPage={hasViewedDevelopersPage}
            companyApiSettings={apiSettings}
            onDisabledItemClick={() => setShowUpgradeModal(true)}
            startTour={startTour}
            showTour={!tourEnded && !openTourEndedModal}
            tourEnded={tourEnded}
            tourOpen={tourOpen}
            companyPlan={company && company.planId}
            companyName={company && company.name}
          >
            <Component {...props} />
          </Layout>
        );
      };
    },
    [
      user,
      company,
      hasViewedDevelopersPage,
      apiSettings,
      startTour,
      tourEnded,
      openTourEndedModal,
      tourOpen,
    ],
  );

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
                  onLogin={login}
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
                startTour();
              }}
            />
          </>
        )}
        {openTourEndedModal && (
          <>
            <TourEnded onDismiss={closeTourEndedModal} />
          </>
        )}
        {showUpgradeModal && (
          <UpgradeModal onDismiss={() => setShowUpgradeModal(false)} />
        )}
        {showPaymentModal && (
          <Billing
            presentation="modal"
            onClose={() => setIsModalClosedManually(true)}
          />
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
            <Route exact path="/team/new" component={InviteMember} />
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
              path="/settings/billing/:tab?"
              render={withLayout(Billing)}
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
        {tourOpen && (
          <Onboarding
            onRequestClose={pauseTour}
            isOpen={tourOpen}
            steps={ONBOARDING_STEPS}
            nextStep={nextStep}
            prevStep={prevStep}
            startAt={onBoardingStep || 0}
            goToStep={onBoardingStep}
            disableInteraction={false}
            endTour={endTour}
          />
        )}
      </Container>
    </HelmetProvider>
  );
}

export default injectIntl(App);
