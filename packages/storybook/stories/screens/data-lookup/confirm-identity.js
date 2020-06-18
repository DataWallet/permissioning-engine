import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';
import {
  CONFIRMED,
  PENDING,
} from '@datawallet/common/shared/request-service-statuses';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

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

const addresses = [
  {line1: 'Fart St. 69', state: 'NY', zip: '1000'},
  {line1: 'Under the bridge', state: 'NY', zip: '1000'},
];

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Confirm Identity - incomplete', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <ConfirmIdentity
        requestType="download"
        alreadySubmitted={false}
        modules={['email', 'phone', 'identity']}
        requestFullfilmentStatus={PENDING}
        requiredIdentityPieces={3}
        id="aaaaa"
        emails={emails}
        phones={phones}
        addresses={[]}
        identity={{firstName: 'Steve', lastName: 'Rogers'}}
        onContinue={action('continue')}
        rectify=""
        onConfirmEmail={action('confirm email')}
        onConfirmPhone={action('confirm phone')}
        onRemoveEmail={action('remove email')}
        onRemovePhone={action('remove phone')}
        onAddNewData={action('add new data')}
      />
    </Container>
  ))
  .add('Confirm Identity - ready to submit', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <ConfirmIdentity
        requestType="sale"
        modules={['email']}
        alreadySubmitted={false}
        requestFullfilmentStatus={PENDING}
        requiredIdentityPieces={1}
        id="aaaaa"
        emails={emailsDone}
        phones={phonesDone}
        addresses={addresses}
        rectify=""
        identity={{firstName: 'Julia', lastName: 'Roberts'}}
        onContinue={action('continue')}
        onConfirmEmail={action('confirm email')}
        onConfirmPhone={action('confirm phone')}
        onRemoveEmail={action('remove email')}
        onRemovePhone={action('remove phone')}
        onAddNewData={action('add new data')}
      />
    </Container>
  ))
  .add('Confirm Identity - Already submitted + pending', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <ConfirmIdentity
        requestType="sale"
        modules={['email']}
        alreadySubmitted
        requestFullfilmentStatus={PENDING}
        requiredIdentityPieces={1}
        id="aaaaa"
        emails={emailsDone}
        phones={phonesDone}
        addresses={addresses}
        rectify=""
        identity={{firstName: 'Julia', lastName: 'Roberts'}}
        onContinue={action('continue')}
        onConfirmEmail={action('confirm email')}
        onConfirmPhone={action('confirm phone')}
        onRemoveEmail={action('remove email')}
        onRemovePhone={action('remove phone')}
        onAddNewData={action('add new data')}
      />
    </Container>
  ))
  .add('Confirm Identity - Already submitted + fullfilled', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <ConfirmIdentity
        requestType="sale"
        modules={['email']}
        alreadySubmitted
        requestFullfilmentStatus={CONFIRMED}
        requiredIdentityPieces={1}
        id="aaaaa"
        emails={emailsDone}
        phones={phonesDone}
        addresses={addresses}
        rectify=""
        identity={{firstName: 'Julia', lastName: 'Roberts'}}
        onContinue={action('continue')}
        onConfirmEmail={action('confirm email')}
        onConfirmPhone={action('confirm phone')}
        onRemoveEmail={action('remove email')}
        onRemovePhone={action('remove phone')}
        onAddNewData={action('add new data')}
      />
    </Container>
  ));
