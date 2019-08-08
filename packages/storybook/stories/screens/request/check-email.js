import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import CheckEmail from '@datawallet/ui/screens/request/check-email';
import theme from '../../../utils/theme';

storiesOf('Screens/Request', module).add('Check email', () => (
  <Container boxBackground="dark-1" theme={theme}>
    <CheckEmail email="joe@example.com" />
  </Container>
));
