import React from 'react';
import {Helmet} from 'react-helmet';
import {Switch, Route, Redirect} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import ActivityContainer from './containers/activity';
import ManageDataContainer from './containers/manage-data';
import ManageDataDetailsContainer from './containers/manage-data-details';

function App({intl}) {
  const withLayout = Component => {
    return () => (
      <Layout
        pendingRequests={0}
        onCloseApp={() => alert('oh noe dont close me!')}
      >
        <Component />
      </Layout>
    );
  };

  return (
    <>
      <Helmet title={intl.formatMessage({id: 'app.title'})} />
      <Container boxBackground="light-2">
        <Switch>
          <Redirect path="/" exact to="/data" />
          <Route
            path="/data"
            exact
            component={withLayout(ManageDataContainer)}
          />
          {/* <Route path="/identity" component={null} /> */}
          {/* <Route path="/earn" component={null} /> */}
          <Route path="/activity" component={withLayout(ActivityContainer)} />
          {/* <Route path="/requests" component={null} /> */}
          <Route path="/data/:id" component={ManageDataDetailsContainer} />
          <Route
            component={withLayout(() => (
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
