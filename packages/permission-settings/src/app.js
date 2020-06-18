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
import BusinessCategories from './containers/business-categories';
import DataManagement from './containers/data-management';
import Theme from './state/theme';
import NotificationState from './state/notifications';
import WithLayout from './containers/menu-layout-container';
import Company from './state/company';

function App({intl}) {
  const {theme} = Theme.useContainer();
  const {publicData} = Company.useContainer();
  if (!theme || !publicData) {
    return null;
  }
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
            exact
            path="/permissions/:categoryId/:tabOrItemId?"
            render={UseCases}
          />

          <Route
            exact
            path="/business-categories/:saleOrShare"
            render={BusinessCategories}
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
