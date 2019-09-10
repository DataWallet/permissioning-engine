import React from 'react';
import {Helmet} from 'react-helmet';
import {Switch, Route, Redirect} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui';
import addCustomTheme from '@datawallet/ui/theme';
import useTheme from '@datawallet/ui/use-theme';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import {STATUSES} from '@datawallet/constants/cosmos';
import ChevyBG from '@datawallet/ui/images/chevrolet-bg.png';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';
import ChevyLogoImage from '@datawallet/ui/images/chevrolet-logo.png';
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

// import cashAppLogo1x from './images/cash-app-example.png';
// import cashAppLogo2x from './images/cash-app-example@2x.png';

// GM THEME EXAMPLE

let exitLink;
if (window.location !== window.parent.location) {
  // The page is in an iframe
  exitLink = DUMMY_COMPANY_URL;
} else {
  // The page is not in an iframe
  exitLink = `${DUMMY_COMPANY_URL}/with-account`;
}

// JAMES KNOB GOBBLER THEME EXAMPLE
// import dwLogo1x from './images/dw-logo.png';
// import dwLogo2x from './images/dw-logo@2x.png';

function App({intl}) {
  const theme = useTheme(() =>
    Promise.resolve(
      addCustomTheme({
        // CASH-APP THEME EXAMPLE
        // primary: '#28C001',
        // logo: {
        //   '1x': cashAppLogo1x,
        //   '2x': cashAppLogo2x,
        // },

        // GM THEME EXAMPLE
        primary: '#e5b340',
        accent: '#e5b340',
        background: {
          color: '#0e0e0e',
        },
        logo: {
          image: ChevyLogoImage,
          background: 'transparent',
        },

        // JAMES KNOB GOBBLER THEME EXAMPLE
        // primary: 'salmon',
        // logo: {
        //   '1x': dwLogo1x,
        //   '2x': dwLogo2x
        // }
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
