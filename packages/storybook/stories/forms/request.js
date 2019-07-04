import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import RequestForm from '@datawallet/forms/src/request/request-form';

storiesOf('Forms/Request', module).add('Request', () => (
  <Container boxBackground="light-1">
    <RequestForm />
  </Container>
));
