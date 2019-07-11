import React from 'react';
import {Helmet} from 'react-helmet';
import {Switch, Route} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import Button from '@datawallet/ui/components/button';
import {FormattedMessage, injectIntl} from 'react-intl';

function App({intl}) {
  return (
    <>
      <Helmet title={intl.formatMessage({id: 'app.title'})} />
      <Switch>
        <Route
          exact
          path="/"
          component={() => (
            <Box>
              <FormattedMessage id="app.title" />
              <Button
                size="small"
                color="light-1"
                label={<FormattedMessage id="app.action" />}
              />
            </Box>
          )}
        />
        <Route
          component={() => (
            <Box alignContent="center" justify="center">
              <Heading textAlign="center">404 - Oh noes</Heading>
            </Box>
          )}
        />
      </Switch>
    </>
  );
}

export default injectIntl(App);
