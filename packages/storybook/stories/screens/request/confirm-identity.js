import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import ConfirmIdentity from '@datawallet/ui/screens/request/confirm-identity';

storiesOf('Screens/Request', module).add('Confirm Identity', () => (
  <Container boxBackground="light-1">
    <ConfirmIdentity />
  </Container>
));
