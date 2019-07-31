import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import ConfirmIdentity from '@datawallet/ui/screens/request/confirm-identity';
import theme from '../../../utils/theme';

storiesOf('Screens/Request', module).add('Confirm Identity', () => (
  <Container boxBackground="light-1" theme={theme}>
    <ConfirmIdentity />
  </Container>
));
