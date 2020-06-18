import React from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Switch, Route} from 'react-router-dom';

import {Box, Heading} from 'grommet';
import {injectIntl} from 'react-intl';
import Container from '@datawallet/ui/components/container';
import Index from './containers';
import Theme from './state/theme';

function App({intl}) {
  const {theme} = Theme.useContainer();
  if (!theme) {
    return null;
  }
  const {brandSettings} = theme.global;

  return (
    <HelmetProvider>
      <Container
        theme={theme}
        boxBackground={{
          image: brandSettings.background.image,
          color: brandSettings.background.color,
          opacity: brandSettings.background.opacity,
        }}
        minBoxHeight="100vh"
      >
        <Helmet
          title={intl.formatMessage({
            id: 'app.title',
            defaultMessage: 'Data Upload',
          })}
        />
        <Switch>
          <Route exact path="/:requestId" component={Index} />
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

export default injectIntl(App);
