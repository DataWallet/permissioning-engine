import React, {useEffect} from 'react';
import {Helmet} from 'react-helmet';
import {Switch, Route, Redirect} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Integrations from './containers/integrations';
import Login from './containers/auth/login';
import Logout from './containers/auth/logout';
import Authentication from './state/authentication';
import User from './state/user';
import Theme from './state/theme';
import Company from './state/company';

// GM THEME EXAMPLE
import Branding from './containers/branding';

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
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;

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
        image: `url(${brandSettings.background.image})`,
        color: brandSettings.background.color,
        opacity: brandSettings.background.opacity,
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
            <Route exact path="/brand" render={withLayout(Branding)} />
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
