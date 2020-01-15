import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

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

const addresses = [
  {line1: 'Fart St. 69', state: 'NY', zip: '1000'},
  {line1: 'Under the bridge', state: 'NY', zip: '1000'},
];

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Confirm Identity', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <ConfirmIdentity
        id="aaaaa"
        emails={emails}
        phones={phones}
        addresses={[]}
        identity={{firstName: 'Steve', lastName: 'Rogers'}}
        onRequestDeletion={action('delete')}
        onRequestDownload={action('download')}
        onCategoriesDownload={action('lookup')}
        onConfirmEmail={action('confirm email')}
        onConfirmPhone={action('confirm phone')}
        onRemoveEmail={action('remove email')}
        onRemovePhone={action('remove phone')}
        onAddNewData={action('add new data')}
      />
    </Container>
  ))
  .add('Confirm Identity - DONE', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <ConfirmIdentity
        id="aaaaa"
        emails={emailsDone}
        phones={phonesDone}
        addresses={addresses}
        identity={{firstName: 'Julia', lastName: 'Roberts'}}
        onRequestDeletion={action('delete')}
        onRequestDownload={action('download')}
        onCategoriesDownload={action('lookup')}
        onConfirmEmail={action('confirm email')}
        onConfirmPhone={action('confirm phone')}
        onRemoveEmail={action('remove email')}
        onRemovePhone={action('remove phone')}
        onAddNewData={action('add new data')}
      />
    </Container>
  ));
