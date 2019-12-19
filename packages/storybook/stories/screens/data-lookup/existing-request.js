import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import ExistingEmail from '@datawallet/ui/screens/data-lookup/existing-request';
import theme from '../../../utils/theme';

storiesOf('Screens/Data Lookup', module).add('Existing email', () => (
  <Container boxBackground="light-1" theme={theme}>
    <ExistingEmail
      companyUrl="http://example.com"
      onContinue={action('continue')}
      onCancel={action('cancel')}
    />
  </Container>
));
