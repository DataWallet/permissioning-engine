import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import DoNotSellForm from '@datawallet/ui/screens/data-lookup/do-not-sell-form';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Do Not Sell Form', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <DoNotSellForm onSubmit={action('submit')} submitting={false} />
    </Container>
  ));
