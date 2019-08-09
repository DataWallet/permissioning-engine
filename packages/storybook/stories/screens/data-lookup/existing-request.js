import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import ExistingEmail from '@datawallet/ui/screens/data-lookup/existing-request';
import theme from '../../../utils/theme';

storiesOf('Screens/Data Lookup', module).add('Existing email', () => (
  <Container boxBackground="light-1" theme={theme}>
    <ExistingEmail />
  </Container>
));
