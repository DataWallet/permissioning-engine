import React from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import ManageData from '@datawallet/ui/screens/manage-data';

storiesOf('Components/Permissioning App/Layout', module)
  .addDecorator(StoryRouter())
  .add('Default', () => (
    <Container boxBackground="light-2">
      <Layout>
        <ManageData />
      </Layout>
    </Container>
  ))
  .add('With Pending Requests', () => (
    <Container boxBackground="light-2">
      <Layout pendingRequests={2}>
        <ManageData />
      </Layout>
    </Container>
  ))
  .add('With Many Pending Requests', () => (
    <Container boxBackground="light-2">
      <Layout pendingRequests={99}>
        <ManageData />
      </Layout>
    </Container>
  ))
  .add('With Too Many Pending Requests', () => (
    <Container boxBackground="light-2">
      <Layout pendingRequests={1822064}>
        <ManageData />
      </Layout>
    </Container>
  ));
