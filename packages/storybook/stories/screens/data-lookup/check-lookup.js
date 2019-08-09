import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import CheckLookup from '@datawallet/ui/screens/data-lookup/check-lookup';
import theme from '../../../utils/theme';

storiesOf('Screens/Data Lookup', module).add('Check lookup', () => (
  <Container boxBackground="light-1" theme={theme}>
    <CheckLookup email="joe@example.com" />
  </Container>
));
