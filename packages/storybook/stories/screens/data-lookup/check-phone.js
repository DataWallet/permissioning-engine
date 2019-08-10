import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import CheckPhone from '@datawallet/ui/screens/data-lookup/check-phone';
import theme from '../../../utils/theme';

storiesOf('Screens/Data Lookup', module).add('Phone code', () => (
  <Container boxBackground="light-1" theme={theme}>
    <CheckPhone phone="1234567890" />
  </Container>
));
