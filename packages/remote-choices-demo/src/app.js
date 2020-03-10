import React from 'react';
import {HelmetProvider} from 'react-helmet-async';
import {Switch, Route, Redirect} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import Container from '@datawallet/ui/components/container';
import DataWalletTheme from '@datawallet/ui/theme';
import Register from './containers/register';

const theme = DataWalletTheme();

function App() {
  return (
    <HelmetProvider>
      <Container theme={theme} minBoxHeight="100vh">
        <Switch>
          <Redirect path="/" exact to="/home" />

          <Route path="/register" component={Register} />

          <Route
            render={() => (
              <Box alignContent="center" justify="center">
                <Heading textAlign="center">404 - Oh noes</Heading>
              </Box>
            )}
          />
        </Switch>
      </Container>
    </HelmetProvider>
  );
}

export default App;
