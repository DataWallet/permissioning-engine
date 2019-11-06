import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui/components/container';
import Wait from '@datawallet/ui/screens/data-lookup/wait';
import theme from '../../../utils/theme';

storiesOf('Screens/Data Lookup', module).add('Waiting room', () => (
  <Container boxBackground="light-1" theme={theme}>
    <Wait companyName="Storybook Corp" />
  </Container>
));
