import React, {useEffect, useState} from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Switch, Route, Redirect} from 'react-router-dom';

import {injectIntl} from 'react-intl';
import {PLAN_IDS} from '@datawallet/constants/ccpa';
import Container from '@datawallet/ui/components/container';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Notification from '@datawallet/ui/components/notifications';
import WelcomeModal from '@datawallet/ui/modals/dashboard/first-login';
import UpgradeModal from '@datawallet/ui/modals/dashboard/upgrade';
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
  const {user, fetchUser} = User.useContainer();
  const {company, fetchCompany} = Company.useContainer();
  const {notifications, clear} = NotificationState.useContainer();
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    if (authenticated) {
      fetchUser();
    }
  }, [authenticated, fetchUser]);

  useEffect(() => {
    if (!company) {
      fetchCompany();
    }
  }, [fetchCompany, company]);

  const withLayout = Component => {
    return props => {
      return (
        <Layout
          email={user && user.email}
          companyName={company && company.name}
          menuItems={[
            {
              to: '/permissions',
              textId: 'menu.permissions',
              textDefault: 'Permissions',
              disabled: company && company.planId === PLAN_IDS.TIER_1,
            },
            {
              to: '/data-objects',
              textId: 'menu.data',
              textDefault: 'Data objects',
              disabled: company && company.planId === PLAN_IDS.TIER_1,
            },
            {
              to: '/data-sources',
              textId: 'menu.data',
              textDefault: 'Data sources',
              disabled: company && company.planId === PLAN_IDS.TIER_1,
            },
            {
              to: '/integrations',
              textId: 'menu.configure',
              textDefault: 'Integrations',
            },
            {
              to: '/branding',
              textId: 'menu.brand',
              textDefault: 'Brand',
            },
            {
              to: '/team',
              textId: 'menu.team',
              textDefault: 'Team',
            },
            {
              to: '/history',
              textId: 'menu.deploy',
              textDefault: 'Version History',
            },
            {
              to: '/activity',
              textId: 'menu.activity',
              textDefault: 'Activity',
            },
          ]}
          profileItems={[
            {
              textId: 'menu.profile-button.account-settings',
              textDefault: 'Account Settings',
              to: '/settings/account',
            },
            {
              textId: 'menu.profile-button.company-settings',
              textDefault: 'Company Settings',
              to: '/settings/company',
            },
            {
              textId: 'menu.profile-button.privacy-settings',
              textDefault: 'Privacy Settings',
              to: '/settings/privacy',
              disabled: company && company.planId === PLAN_IDS.TIER_1,
            },
            {
              textId: 'menu.profile-button.logout',
              textDefault: 'Log out',
              to: '/logout',
            },
          ]}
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
        {authenticated && user && (
          <Switch>
            <Route path="/home" component={withLayout(Home)} />
            <Route path="/permissions" component={Permissions} />
            <Route path="/data-objects" component={DataObjects} />
            <Route path="/data-sources" component={DataSources} />
            <Route path="/integrations" render={withLayout(Integrations)} />
            <Route exact path="/activity" render={withLayout(Activity)} />
            <Route exact path="/branding" render={withLayout(Branding)} />
            <Route exact path="/team" render={withLayout(ListMembers)} />
            <Route exact path="/team/new" component={InviteMember} />
            <Route exact path="/team/edit/:userId" component={EditMember} />
            <Redirect from="/settings" to="/settings/account" exact />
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
            <Redirect from="/history" to="/history/versions" exact />
            <Route path="/history/:tab" render={withLayout(Versions)} />
            <Route exact path="/version-view/:id" render={View} />
            <Route
              path="/logout"
              component={() => <Logout onLoad={logout} />}
            />
            <Redirect from="*" to="/home" />
          </Switch>
        )}
      </Container>
    </HelmetProvider>
  );
}

export default injectIntl(App);
