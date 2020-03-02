import React from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Switch, Route, Redirect} from 'react-router-dom';

import {injectIntl} from 'react-intl';

import Container from '@datawallet/ui/components/container';
import Notification from '@datawallet/ui/components/notifications';
import RegistrationSuccessful from '@datawallet/ui/screens/admin/auth/registration-successful';
import Login from './containers/auth/login';
import SignUp from './containers/auth/sign-up';
import Forgot from './containers/auth/forgot';
import Reset from './containers/auth/reset';
import Join from './containers/auth/join';
import Authentication from './state/authentication';
import Theme from './state/theme';
import NotificationState from './state/notifications';
import AuthenticatedApp from './authenticated-app';

function App({intl}) {
  const {
    authenticated,
    authenticating,
    authenticationError,
    login,
    requestEmailResetLink,
    getEmailWithToken,
    resetPasswordWithToken,
    getInfoWithToken,
    onJoinWithToken,
    register,
  } = Authentication.useContainer();
  const {notifications, clear} = NotificationState.useContainer();
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;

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
        {authenticated && <AuthenticatedApp />}
      </Container>
    </HelmetProvider>
  );
}

export default injectIntl(App);
