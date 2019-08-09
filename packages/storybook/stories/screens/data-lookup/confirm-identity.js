import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';
import theme from '../../../utils/theme';

const emails = [
  {email: 'joe@primary.com', confirmed: true},
  {email: 'joe@secondary.com', confirmed: false},
  {email: 'joe@ternary.com', confirmed: true},
];

const phones = [
  {phone: '1234567890', confirmed: false},
  {phone: '0987654321', confirmed: true},
];

const emailsDone = [
  {email: 'joe@primary.com', confirmed: true},
  {email: 'joe@secondary.com', confirmed: true},
  {email: 'joe@ternary.com', confirmed: true},
];

const phonesDone = [
  {phone: '1234567890', confirmed: true},
  {phone: '0987654321', confirmed: true},
];

storiesOf('Screens/Data Lookup', module)
  .add('Confirm Identity', () => (
    <Container boxBackground="light-1" theme={theme}>
      <ConfirmIdentity emails={emails} phones={phones} />
    </Container>
  ))
  .add('Confirm Identity - DONE', () => (
    <Container boxBackground="light-1" theme={theme}>
      <ConfirmIdentity emails={emailsDone} phones={phonesDone} />
    </Container>
  ));
