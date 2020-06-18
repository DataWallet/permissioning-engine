import React from 'react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import AccountSettings from '@datawallet/ui/screens/admin/account-settings';
import theme from '../../../utils/theme';

const form = {
  name: 'Cheverolet',
  phone: '800-822-1020',
  serviceHours: 'Mon-Sat, 8 a.m. - 9 p.m. (EST)',
  address: 'P.O. Box 33136',
  city: 'Detroit',
  state: 'MI',
  zip: '48323-5136',
  companyName: 'My Super Company',
  homePageUrl: 'http://example.com',
  email: 'support@example.com',
  helpUrl: 'http://example.com/contact',
  privacyUrl: 'http://example.com/privacy',
};

storiesOf('Screens/Admin/Account settings', module)
  .add('Form - Default', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <AccountSettings
          form={form}
          onInputChange={action('input')}
          onSubmit={action('submit')}
          onDoNotSellChange={action('donotsellchange')}
          onRectifyChange={action('rectifychange')}
          fetching={false}
        />
      </Container>
    );
  })
  .add('Form - Fetching', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <AccountSettings
          form={form}
          onInputChange={action('input')}
          onSubmit={action('submit')}
          onDoNotSellChange={action('donotsellchange')}
          onRectifyChange={action('rectifychange')}
          fetching
        />
      </Container>
    );
  })
  .add('Form - Highlighted', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <AccountSettings
          form={form}
          onInputChange={action('input')}
          onSubmit={action('submit')}
          onDoNotSellChange={action('donotsellchange')}
          onRectifyChange={action('rectifychange')}
          fetching={false}
          highlightedSection="company-information"
        />
      </Container>
    );
  });
