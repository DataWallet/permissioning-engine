import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .add('Request Form', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <RequestForm onSubmit={action('submit')} submitting={false} />
    </Container>
  ))
  .add('Request Form - at least three data sources error', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <RequestForm
        submitError="At least three data sources should be added"
        onSubmit={action('submit')}
        submitting={false}
      />
    </Container>
  ))
  .add('Request Form - fetching', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <RequestForm onSubmit={action('submit')} submitting />
    </Container>
  ));
