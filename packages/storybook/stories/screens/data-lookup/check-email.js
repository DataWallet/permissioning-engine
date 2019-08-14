import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import CheckEmail from '@datawallet/ui/screens/data-lookup/check-email';
import theme from '../../../utils/theme';

storiesOf('Screens/Data Lookup', module).add('Check email', () => (
  <Container boxBackground="light-1" theme={theme}>
    <CheckEmail email="joe@example.com" />
  </Container>
));
