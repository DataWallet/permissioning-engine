import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui';
import RequestForm from '@datawallet/ui/screens/request/request-form';
import theme from '../../../utils/theme';

storiesOf('Screens/Request', module).add('Request Form', () => (
  <Container boxBackground="light-1" theme={theme}>
    <RequestForm onSubmit={action('submit')} />
  </Container>
));
