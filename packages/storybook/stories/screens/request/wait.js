import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import Wait from '@datawallet/ui/screens/request/wait';

storiesOf('Screens/Request', module).add('Waiting room', () => (
  <Container boxBackground="light-1">
    <Wait />
  </Container>
));
