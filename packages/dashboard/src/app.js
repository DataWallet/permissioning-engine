import React, {useEffect} from 'react';
import {Helmet} from 'react-helmet';
import {Switch, Route, Redirect} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui';
import useTheme from '@datawallet/ui/use-theme';
import addCustomTheme from '@datawallet/ui/theme';
import ChevyBG from '@datawallet/ui/images/chevrolet-bg.png';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Home from './containers/home';
import Integrations from './containers/integrations';
import Login from './containers/auth/login';
import Logout from './containers/auth/logout';
import Authentication from './state/authentication';
import User from './state/user';
import Company from './state/company';

// GM THEME EXAMPLE
import gmLogo1x from './images/chevy.png';
import gmLogo2x from './images/chevy@2x.png';

function App({intl}) {
  const {
    authenticated,
    authenticating,
    authenticationError,
    login,
    logout,
  } = Authentication.useContainer();
  const {user, fetchUser} = User.useContainer();
  const {company, fetchCompany} = Company.useContainer();
  useEffect(() => {
    if (authenticated) {
      fetchUser();
    }
  }, [authenticating]);

  useEffect(() => {
    if (user) {
      fetchCompany();
    }
  }, [user]);

  const theme = useTheme(() =>
    Promise.resolve(
      addCustomTheme({
        // GM THEME EXAMPLE
        primary: '#e5b340',
        accent: '#e5b340',
        background: '#0e0e0e',
        logo: {
          '1x': gmLogo1x,
          '2x': gmLogo2x,
        },
      }),
    ),
  );

  const withLayout = Component => {
    return props => {
      return (
        <Layout
          email={user && user.email}
          companyName={company && company.name}
        >
          <Component {...props} />
        </Layout>
      );
    };
  };

  return (
    <Container
      theme={theme}
      boxBackground={{
        image: `url(${ChevyBG})`,
        color: 'blue-1',
      }}
      minBoxHeight="100vh"
    >
      <Helmet title={intl.formatMessage({id: 'app.title'})} />
      <Switch>
        {!authenticated && (
          <>
            <Route
              exact
              path="/"
              render={() => (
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
        {authenticated && user && (
          <Switch>
            <Route exact path="/" render={withLayout(Home)} />
            <Route path="/integrations" render={withLayout(Integrations)} />
            <Route
              path="/logout"
              component={() => <Logout onLoad={logout} />}
            />
            <Route
              render={withLayout(() => (
                <Box alignContent="center" justify="center">
                  <Heading textAlign="center">404 - Oh noes</Heading>
                </Box>
              ))}
            />
          </Switch>
        )}
      </Switch>
    </Container>
  );
}

export default injectIntl(App);
