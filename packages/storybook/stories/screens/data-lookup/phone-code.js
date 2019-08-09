import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import PhoneCode from '@datawallet/ui/screens/data-lookup/phone-code';
import theme from '../../../utils/theme';

storiesOf('Screens/Data Lookup', module).add('Phone code', () => (
  <Container boxBackground="light-1" theme={theme}>
    <PhoneCode phone="1234567890" />
  </Container>
));
