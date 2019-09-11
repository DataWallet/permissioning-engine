import React from 'react';
import {Helmet} from 'react-helmet';
import {Switch, Route, Redirect} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui/components/container';
import addCustomTheme from '@datawallet/ui/theme';
import useTheme from '@datawallet/ui/use-theme';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import {STATUSES} from '@datawallet/constants/cosmos';
import ChevyBG from '@datawallet/ui/images/chevrolet-bg.png';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';
import AcmeLogoImage from '@datawallet/ui/images/acme-logo.png';
import ActivityContainer from './containers/activity';
import IdentityContainer from './containers/identity';
import IdentityFormContainer from './containers/identity-form';
import IdentityConfirmContainer from './containers/identity-confirm';
import CheckPhoneContainer from './containers/check-phone';
import ManageDataContainer from './containers/manage-data';
import ManageDataDetailsContainer from './containers/manage-data-details';
import RequestsContainer from './containers/requests';
import CombinedProvider from './state/combined';
import Requests from './state/requests';
import User from './state/user';

let exitLink;
if (window.location !== window.parent.location) {
  // The page is in an iframe
  exitLink = DUMMY_COMPANY_URL;
} else {
  // The page is not in an iframe
  exitLink = `${DUMMY_COMPANY_URL}/with-account`;
}

function App({intl}) {
  const theme = useTheme(() =>
    Promise.resolve(
      addCustomTheme({
        primary: '#e5b340',
        accent: '#e5b340',
        background: {
          color: '#0e0e0e',
        },
        logo: {
          image: AcmeLogoImage,
          background: 'transparent',
        },
      }),
    ),
  );

  const withLayout = Component => {
    return props => {
      const {requests} = Requests.useContainer();
      const {emails} = User.useContainer();

      const pendingRequests = (requests || []).filter(
        ({status}) => status === STATUSES.PENDING,
      );
      return (
        <Layout
          email={emails[0]}
          pendingRequests={pendingRequests.length}
          onCloseApp={() => {
            window.location.href = exitLink;
          }}
        >
          <Component {...props} />
        </Layout>
      );
    };
  };

  return (
    <CombinedProvider>
      <Helmet
        title={intl.formatMessage({
          id: 'app.title',
          defaultMessage: 'Data Dashboard',
        })}
      />
      <Container
        boxBackground={{
          image: `url(${ChevyBG})`,
          color: 'blue-1',
        }}
        theme={theme}
      >
        <Switch>
          <Redirect path="/" exact to="/data" />

          <Route
            path="/data"
            exact
            component={withLayout(ManageDataContainer)}
          />

          <Route
            exact
            path="/accounts"
            component={withLayout(IdentityContainer)}
          />
          <Route
            exact
            path="/accounts/form"
            component={IdentityFormContainer}
          />
          <Route
            exact
            path="/accounts/confirm/:id"
            component={IdentityConfirmContainer}
          />
          <Route
            exact
            path="/accounts/confirm/:id/phone"
            component={CheckPhoneContainer}
          />

          {/* <Route path="/earn" component={null} /> */}
          <Route path="/activity" component={withLayout(ActivityContainer)} />
          <Route
            path="/requests/:requestId?"
            component={withLayout(RequestsContainer)}
          />

          <Route
            path="/data/:categoryId/:useCaseId?"
            component={ManageDataDetailsContainer}
          />

          <Route
            component={withLayout(() => (
              <Box alignContent="center" justify="center">
                <Heading textAlign="center">404 - Oh noes</Heading>
              </Box>
            ))}
          />
        </Switch>
      </Container>
    </CombinedProvider>
  );
}

export default injectIntl(App);
