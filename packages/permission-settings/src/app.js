import React from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Switch, Route, Redirect} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui/components/container';
import Notification from '@datawallet/ui/components/notifications';
import HomeContainer from './containers/home';
import IdentityContainer from './containers/identity';
import IdentityFormContainer from './containers/identity-form';
import IdentityConfirmContainer from './containers/identity-confirm';
import CheckPhoneContainer from './containers/check-phone';
import Permissions from './containers/permissions';
import UseCases from './containers/use-cases';
import DataManagement from './containers/data-management';
import RequestsContainer from './containers/requests';
import Theme from './state/theme';
import NotificationState from './state/notifications';
import WithLayout from './containers/menu-layout-container';

function App({intl}) {
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;
  const {notifications, clear} = NotificationState.useContainer();

  return (
    <HelmetProvider>
      <Helmet
        title={intl.formatMessage({
          id: 'app.title',
          defaultMessage: 'Data Dashboard',
        })}
      />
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
        <Switch>
          <Redirect path="/" exact to="/home" />

          <Route path="/data" render={DataManagement} />

          <Route
            path="/permissions"
            exact
            render={() => (
              <WithLayout>
                <Permissions />
              </WithLayout>
            )}
          />

          <Route
            exact
            path="/accounts"
            render={() => (
              <WithLayout>
                <IdentityContainer />
              </WithLayout>
            )}
          />
          <Route exact path="/accounts/form" render={IdentityFormContainer} />
          <Route
            exact
            path="/accounts/confirm/:id"
            render={IdentityConfirmContainer}
          />
          <Route
            exact
            path="/accounts/confirm/:id/phone"
            render={CheckPhoneContainer}
          />

          <Route path="/home" render={HomeContainer} />
          <Route
            path="/requests/:requestId?"
            render={() => (
              <WithLayout>
                <RequestsContainer />
              </WithLayout>
            )}
          />

          <Route
            exact
            path="/permissions/:categoryId/:tabOrUseCaseId?"
            render={UseCases}
          />

          <Route
            render={() => (
              <WithLayout>
                <Box alignContent="center" justify="center">
                  <Heading textAlign="center">404 - Oh noes</Heading>
                </Box>
              </WithLayout>
            )}
          />
        </Switch>
      </Container>
    </HelmetProvider>
  );
}

export default injectIntl(App);
