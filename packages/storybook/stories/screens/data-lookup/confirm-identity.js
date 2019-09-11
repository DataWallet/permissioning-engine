import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';
import theme from '../../../utils/theme';

const CONFIRMED = 'confirmed';
const PENDING = 'pending';

const emails = [
  {id: 'joe@primary.com', status: CONFIRMED},
  {id: 'joe@secondary.com', status: PENDING},
  {id: 'joe@ternary.com', status: CONFIRMED},
];

const phones = [
  {id: '1234567890', status: CONFIRMED},
  {id: '0987654321', status: PENDING},
];

const emailsDone = [
  {id: 'joe@primary.com', status: CONFIRMED},
  {id: 'joe@secondary.com', status: CONFIRMED},
  {id: 'joe@ternary.com', status: CONFIRMED},
];

const phonesDone = [
  {id: '1234567890', status: CONFIRMED},
  {id: '0987654321', status: CONFIRMED},
];

storiesOf('Screens/Data Lookup', module)
  .add('Confirm Identity', () => (
    <Container boxBackground="light-1" theme={theme}>
      <ConfirmIdentity
        id="aaaaa"
        emails={emails}
        phones={phones}
        onContinue={action('continue')}
        onConfirmEmail={action('confirm email')}
        onConfirmPhone={action('confirm phone')}
        onRemoveEmail={action('remove email')}
        onRemovePhone={action('remove phone')}
      />
    </Container>
  ))
  .add('Confirm Identity - DONE', () => (
    <Container boxBackground="light-1" theme={theme}>
      <ConfirmIdentity
        id="aaaaa"
        emails={emailsDone}
        phones={phonesDone}
        onContinue={action('continue')}
        onConfirmEmail={action('confirm email')}
        onConfirmPhone={action('confirm phone')}
        onRemoveEmail={action('remove email')}
        onRemovePhone={action('remove phone')}
      />
    </Container>
  ));
