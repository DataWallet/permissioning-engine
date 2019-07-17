import React from 'react';
import {Helmet} from 'react-helmet';
import {Switch, Route} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui';
import ManageData from '@datawallet/ui/screens/manage-data';
import Layout from '@datawallet/ui/components/permissioning-app/layout';

function App({intl}) {
  return (
    <>
      <Helmet title={intl.formatMessage({id: 'app.title'})} />
      <Container boxBackground="light-2">
        <Layout
          pendingRequests={0}
          onCloseApp={() => alert('oh noe dont close me!')}
        >
          <Switch>
            <Route path="/" exact component={ManageData} />
            <Route
              component={() => (
                <Box alignContent="center" justify="center">
                  <Heading textAlign="center">404 - Oh noes</Heading>
                </Box>
              )}
            />
          </Switch>
        </Layout>
      </Container>
    </>
  );
}

export default injectIntl(App);
