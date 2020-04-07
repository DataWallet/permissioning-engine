import React from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Switch, Route, Redirect} from 'react-router-dom';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui/components/container';
import Registered from '@datawallet/ui/screens/admin/auth/registration-successful';

import Login from './containers/auth/login';
import SignUp from './containers/auth/sign-up';
import Forgot from './containers/auth/forgot';
import Reset from './containers/auth/reset';
import Join from './containers/auth/join';
import NotificationContainer from './containers/notifications';

import Authentication from './state/authentication';
import Theme from './state/theme';
import AuthenticatedApp from './authenticated-app';

function App({intl}) {
  const {authenticated} = Authentication.useContainer();
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;

  return (
    <HelmetProvider>
      <Container
        theme={theme}
        boxBackground={{
          image: brandSettings.background.image,
          color: '#efeff4', // TODO: change when we have the new theme everywhere
          opacity: brandSettings.background.opacity,
        }}
        minBoxHeight="100vh"
        overflow="hidden"
      >
        <NotificationContainer />
        <Helmet
          title={intl.formatMessage({
            id: 'app.title',
            defaultMessage: 'CCPA Management Dashboard',
          })}
        />
        {authenticated ? (
          <AuthenticatedApp />
        ) : (
          <Switch>
            <Route exact path="/login" component={Login} />
            <Route exact path="/register" component={SignUp} />
            <Route exact path="/registered" component={Registered} />
            <Route exact path="/forgot" component={Forgot} />
            <Route exact path="/reset/:resetToken" component={Reset} />
            <Route exact path="/join/:inviteToken" component={Join} />
            <Redirect from="*" to="/login" />
          </Switch>
        )}
      </Container>
    </HelmetProvider>
  );
}

export default injectIntl(App);
