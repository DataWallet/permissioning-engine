import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import ExistingEmail from '@datawallet/ui/screens/data-lookup/existing-request';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Existing email', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <ExistingEmail
        companyUrl="http://example.com"
        onContinue={action('continue')}
        onCancel={action('cancel')}
      />
    </Container>
  ));
