import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui/components/container';
import CheckEmail from '@datawallet/ui/screens/data-lookup/check-email';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Check email', () => (
    <Container boxBackground="light-1" theme={theme}>
      <CheckEmail email="joe@example.com" helpUrl="http://example.com" />
    </Container>
  ));
