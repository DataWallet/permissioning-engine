import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import CheckPhone from '@datawallet/ui/screens/data-lookup/check-phone';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Phone code', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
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
    <Container boxBackground="light-4" theme={theme} pad="large">
      <CheckPhone
        error
        phone="1234567890"
        onCancel={action('cancel')}
        onConfirm={action('confirm')}
        onResend={action('resend')}
      />
    </Container>
  ));
