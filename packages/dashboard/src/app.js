import React, {useEffect, useState} from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Switch, Route, Redirect, useHistory} from 'react-router-dom';

import {
  StripeProvider,
  Elements as StripeElements,
} from 'react-stripe-elements';
import {injectIntl} from 'react-intl';
import dwSDK from '@datawallet/permissioning-engine-sdk/lib/index';
import {items as checklistItems} from '@datawallet/common/shared/checklist';
import Container from '@datawallet/ui/components/container';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Notification from '@datawallet/ui/components/notifications';
import WelcomeModal from '@datawallet/ui/modals/dashboard/first-login';
import UpgradeModal from '@datawallet/ui/modals/dashboard/upgrade';
import SubscriptionUnpaidModal from '@datawallet/ui/modals/dashboard/subscription-unpaid';
import RegistrationSuccessful from '@datawallet/ui/screens/admin/auth/registration-successful';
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
import PaymentForm from './containers/payment-form';

import Versions from './containers/versions';
import Subscription from './state/subscription';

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
    fetch,
  } = Authentication.useContainer();
  const {user, fetchUser} = User.useContainer();
  const {
    apiSettings,
    fetchApiSettings,
    company,
    fetchCompany,
  } = Company.useContainer();
  const {notifications, clear} = NotificationState.useContainer();
  const {push: redirect} = useHistory();
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;
  const {subscription, fetchSubscription} = Subscription.useContainer();

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    if (authenticated) {
      fetchUser();
      fetchSubscription();
    }
  }, [authenticated, fetchUser, fetchSubscription]);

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
          checklistItems={checklistItems.map(item => ({
            ...item,
            onClick: () => {
              item.actions.map(async action => {
                if (action.redirect) {
                  redirect(action.redirect);
                } else if (action.post) {
                  await fetch(action.post, {method: 'POST'});
                  fetchCompany();
                } else if (action.launch.noAccountFlow) {
                  dwSDK.push(['config', company.id]);
                  dwSDK.push(['launch']);
                }
              });
            },
            checked: item.checked({
              ...company,
              apiSettings,
            }),
            trialEnd: subscription && subscription.trialEnd,
          }))}
          companyApiSettings={apiSettings}
          onDisabledItemClick={() => setShowUpgradeModal(true)}
        >
          <Component {...props} />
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
          <WelcomeModal
            companyName={company.name}
            onDismiss={() => setFirstLogin(false)}
          />
        )}
        {showUpgradeModal && (
          <UpgradeModal onDismiss={() => setShowUpgradeModal(false)} />
        )}
        {authenticated &&
          company &&
          subscription &&
          subscription.status !== 'active' &&
          subscription.status !== 'trialing' && (
            <SubscriptionUnpaidModal companyName={company.name}>
              <StripeProvider apiKey="pk_test_Ehd6IcDhcNX5gkZAlFtWSF1q00hlbzsi2m">
                <StripeElements>
                  <PaymentForm />
                </StripeElements>
              </StripeProvider>
            </SubscriptionUnpaidModal>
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
      </Container>
    </HelmetProvider>
  );
}

export default injectIntl(App);
