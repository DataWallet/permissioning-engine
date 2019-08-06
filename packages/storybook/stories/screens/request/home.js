import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import Home from '@datawallet/ui/screens/request/home';
import {action} from '@storybook/addon-actions';
import theme from '../../../utils/theme';

storiesOf('Screens/Request', module).add('Home', () => (
  <Container boxBackground="light-1" theme={theme}>
    <Home
      onAccount={action('account')}
      onRequestForm={action('request-form')}
    />
  </Container>
));
