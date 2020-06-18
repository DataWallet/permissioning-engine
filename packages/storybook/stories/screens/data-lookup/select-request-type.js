import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import SelectRequestType from '@datawallet/ui/screens/data-lookup/select-request-type';
import {ACTIONS} from '@datawallet/constants/cosmos';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Select request type', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <SelectRequestType onContinueClick={action('onContinue')} />
    </Container>
  ))
  .add('Select request type - preselected', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <SelectRequestType
        onContinueClick={action('onContinue')}
        defaultRequestType={ACTIONS.LOOKUP}
      />
    </Container>
  ))
  .add('Select request type - hidden do-not-sell', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <SelectRequestType
        onContinueClick={action('onContinue')}
        doNotSellDisabled
      />
    </Container>
  ))
  .add('Select request type - with rectify', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <SelectRequestType
        onContinueClick={action('onContinue')}
        rectifyEnabled
      />
    </Container>
  ));
