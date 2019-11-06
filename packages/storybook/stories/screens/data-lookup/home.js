import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui/components/container';
import {action} from '@storybook/addon-actions';
import Home from '@datawallet/ui/screens/data-lookup/home';
import theme from '../../../utils/theme';

storiesOf('Screens/Data Lookup', module).add('Home', () => (
  <Container boxBackground="light-1" theme={theme}>
    <Home
      companyName="Storybook Corp"
      onExisting={action('existing')}
      onRequestForm={action('request-form')}
    />
  </Container>
));
