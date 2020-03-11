import React from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Switch, Route, Redirect} from 'react-router-dom';
import jsonwebtoken from 'jsonwebtoken';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import {
  BACK_END_URL,
  REMOTE_CHOICES_DEMO_URL,
} from '@datawallet/constants/urls';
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

window.addEventListener('message', async event => {
  const {
    data: {remoteChoice},
  } = event;

  if (!remoteChoice) {
    return;
  }

  const {
    id,
    payload: [token, publicIds, optIn],
  } = remoteChoice;
  const {sub: userId} = jsonwebtoken.decode(token);
  const path = optIn ? 'opt-in-to-use-cases' : 'opt-out-from-use-cases';

  const response = await fetch(`${BACK_END_URL}/choices/${userId}/${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(publicIds.map(publicId => ({publicId}))),
  });

  if (!response.ok) {
    window.parent.postMessage(
      {remoteChoice: {id, error: await response.json()}},
      REMOTE_CHOICES_DEMO_URL,
    );
    return;
  }

  window.parent.postMessage({remoteChoice: {id}}, REMOTE_CHOICES_DEMO_URL);
});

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
