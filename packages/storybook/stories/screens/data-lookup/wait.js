import React from 'react';
import StoryRouter from 'storybook-react-router';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui/components/container';
import Wait from '@datawallet/ui/screens/data-lookup/wait';
import theme from '../../../utils/theme';
import intlDecorator from './intl-decorator';

storiesOf('Screens/Data Lookup', module)
  .addDecorator(intlDecorator)
  .addDecorator(StoryRouter())
  .add('Waiting room', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <Wait
        companyName="Storybook Corp"
        companyUrl="http://example.com"
        requestType="download"
      />
    </Container>
  ))
  .add('Waiting room, but not that long', () => (
    <Container boxBackground="light-4" theme={theme} pad="large">
      <Wait
        companyName="Storybook Corp"
        companyUrl="http://example.com"
        requestType="sale"
      />
    </Container>
  ));
