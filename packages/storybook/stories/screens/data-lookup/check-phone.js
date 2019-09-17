import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import CheckPhone from '@datawallet/ui/screens/data-lookup/check-phone';
import theme from '../../../utils/theme';

storiesOf('Screens/Data Lookup', module)
  .add('Phone code', () => (
    <Container boxBackground="light-1" theme={theme}>
      <CheckPhone
        error={false}
        phone="1234567890"
        onCancel={action('cancel')}
        onConfirm={action('confirm')}
        onResend={action('resend')}
      />
    </Container>
  ))
  .add('Phone code - ERROR', () => (
    <Container boxBackground="light-1" theme={theme}>
      <CheckPhone
        error
        phone="1234567890"
        onCancel={action('cancel')}
        onConfirm={action('confirm')}
        onResend={action('resend')}
      />
    </Container>
  ));
