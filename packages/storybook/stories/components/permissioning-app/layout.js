import React from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/permissioning-app/layout';

storiesOf('Components/Permissioning App/Layout', module)
  .addDecorator(StoryRouter())
  .add('Default', () => (
    <Container boxBackground="dark-2">
      <Layout />
    </Container>
  ))
  .add('With Pending Requests', () => (
    <Container boxBackground="dark-2">
      <Layout pendingRequests={2} />
    </Container>
  ))
  .add('With Many Pending Requests', () => (
    <Container boxBackground="dark-2">
      <Layout pendingRequests={99} />
    </Container>
  ))
  .add('With Too Many Pending Requests', () => (
    <Container boxBackground="dark-2">
      <Layout pendingRequests={1822064} />
    </Container>
  ));
