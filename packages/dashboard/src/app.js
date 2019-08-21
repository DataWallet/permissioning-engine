import React from 'react';
import {Helmet} from 'react-helmet';
import {Switch, Route, Redirect} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui';
import useTheme from '@datawallet/ui/use-theme';
import addCustomTheme from '@datawallet/ui/theme';
import Navbar from '@datawallet/ui/components/dashboard/navbar';
import Home from './containers/home';
import Configure from './containers/configure';
import Login from './containers/auth/login';
import Logout from './containers/auth/logout';
import useAuthentication from './utils/hooks/use-authentication';

function App({intl}) {
  const {
    authenticated,
    authenticating,
    authenticationError,
    login,
    logout,
    // session,
  } = useAuthentication();

  const theme = useTheme(() =>
    Promise.resolve(
      addCustomTheme({
        // CASH-APP THEME EXAMPLE
        primary: '#28C001',
      }),
    ),
  );

  return (
    <Container theme={theme} boxBackground="light-2" minBoxHeight="100vh">
      <Helmet title={intl.formatMessage({id: 'app.title'})} />
      <Switch>
        {!authenticated && (
          <>
            <Route
              exact
              path="/"
              component={() => (
                <Login
                  onLogin={login}
                  isAuthenticating={authenticating}
                  error={authenticationError}
                />
              )}
            />
            <Redirect to="/" />
          </>
        )}
        {authenticated && (
          <Box direction="row" fill>
            <Navbar onNotificationIconClick={() => {}} />
            <Route exact path="/" component={Home} />
            <Route path="/configure" component={Configure} />
            <Route
              path="/logout"
              component={() => <Logout onLoad={logout} />}
            />
          </Box>
        )}
        <Route
          component={() => (
            <Box alignContent="center" justify="center">
              <Heading textAlign="center">404 - Oh noes</Heading>
            </Box>
          )}
        />
      </Switch>
    </Container>
  );
}

export default injectIntl(App);
