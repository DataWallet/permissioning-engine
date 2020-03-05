import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui/components/container';
import {action} from '@storybook/addon-actions';
import Home from '@datawallet/ui/screens/data-lookup/home';
import theme from '../../../utils/theme';
import intlDecorator, {frIntlDecorator} from './intl-decorator';

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Home', () => (
    <Container boxBackground="light-1" theme={theme}>
      <Home
        companyUrl="http://example.com"
        companyName="Storybook Corp"
        companyContactInfo={{
          phone: '800-222-1020',
          serviceHours: 'Mon–Sat, 8 a.m.–9 p.m. (EST)',
        }}
        companySettings={{
          address: 'P.O. Box 33136',
          city: 'Detroit',
          state: 'MI',
          zip: '48323-5136',
        }}
        onExisting={action('existing')}
        onRequestForm={action('request-form')}
        onDoNotSell={action('do-not-sell')}
      />
    </Container>
  ));

storiesOf('Screens/Data Lookup Intl', module)
  .addDecorator(frIntlDecorator)
  .add('Home - French', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <Home
        companyUrl="http://example.com"
        companyName="Storybook Corp"
        companyContactInfo={{
          phone: '800-222-1020',
          serviceHours: 'Mon–Sat, 8 a.m.–9 p.m. (EST)',
        }}
        companySettings={{
          address: 'P.O. Box 33136',
          city: 'Detroit',
          state: 'MI',
          zip: '48323-5136',
        }}
        onExisting={action('existing')}
        onRequestForm={action('request-form')}
        onDoNotSell={action('do-not-sell')}
      />
    </Container>
  ));
