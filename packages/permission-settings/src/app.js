import React, {useCallback} from 'react';
import {Helmet} from 'react-helmet';
import {Switch, Route, Redirect} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui/components/container';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import {STATUSES} from '@datawallet/constants/cosmos';
import Notification from '@datawallet/ui/components/notifications';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';
import HomeContainer from './containers/home';
import IdentityContainer from './containers/identity';
import IdentityFormContainer from './containers/identity-form';
import IdentityConfirmContainer from './containers/identity-confirm';
import CheckPhoneContainer from './containers/check-phone';
import Permissions from './containers/permissions';
import UseCases from './containers/use-cases';
import DataManagement from './containers/data-management';
import RequestsContainer from './containers/requests';
import Requests from './state/requests';
import UseCaseCategories from './state/use-case-categories';
import User from './state/user';
import Theme from './state/theme';
import NotificationState from './state/notifications';

let exitLink;
if (window.location !== window.parent.location) {
  // The page is in an iframe
  exitLink = DUMMY_COMPANY_URL;
} else {
  // The page is not in an iframe
  exitLink = `${DUMMY_COMPANY_URL}/with-account`;
}

function App({intl}) {
  const {theme} = Theme.useContainer();
  const {requests} = Requests.useContainer();
  const {categories} = UseCaseCategories.useContainer();
  const {emails} = User.useContainer();
  const {brandSettings} = theme.global;
  const {notifications, clear} = NotificationState.useContainer();

  const withLayout = useCallback(
    Component => {
      return props => {
        const pendingRequests = (requests || []).filter(
          ({status}) => status === STATUSES.PENDING,
        );
        return (
          <Layout
            email={emails[0]}
            pendingRequests={pendingRequests.length}
            useCaseCategories={categories ? categories.length : 0}
            onCloseApp={() => {
              window.location.href = exitLink;
            }}
          >
            <Component {...props} />
          </Layout>
        );
      };
    },
    [emails[0], requests.length], // eslint-disable-line
  );

  return (
    <>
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

          <Route path="/permissions" exact render={withLayout(Permissions)} />

          <Route
            exact
            path="/accounts"
            render={withLayout(IdentityContainer)}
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
            render={withLayout(RequestsContainer)}
          />

          <Route
            exact
            path="/permissions/:categoryId/:tabOrUseCaseId?"
            render={UseCases}
          />

          <Route
            render={withLayout(() => (
              <Box alignContent="center" justify="center">
                <Heading textAlign="center">404 - Oh noes</Heading>
              </Box>
            ))}
          />
        </Switch>
      </Container>
    </>
  );
}

export default injectIntl(App);
