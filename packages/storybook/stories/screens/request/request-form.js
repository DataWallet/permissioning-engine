import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import RequestForm from '@datawallet/ui/screens/request/request-form';

storiesOf('Screens/Request', module).add('Request Form', () => (
  <Container boxBackground="light-1">
    <RequestForm />
  </Container>
));
