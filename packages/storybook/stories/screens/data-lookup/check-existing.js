import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui/components/container';
import CheckExisting from '@datawallet/ui/screens/data-lookup/check-existing';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Check existing', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <CheckExisting email="joe@example.com" helpUrl="http://example.com" />
    </Container>
  ));
