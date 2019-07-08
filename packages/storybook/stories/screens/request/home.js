import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import Home from '@datawallet/ui/screens/request/home';

storiesOf('Screens/Request', module).add('Home', () => (
  <Container boxBackground="light-1">
    <Home />
  </Container>
));
