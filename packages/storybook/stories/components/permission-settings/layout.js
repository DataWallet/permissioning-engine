import React from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import ManageData from '@datawallet/ui/screens/manage-data';
import theme, {differentTheme} from '../../../utils/theme';

const useCaseCategories = [
  {
    name: 'Marketing and communications',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    name: 'Emergency Services',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    name: 'Location Services',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    name: 'Engineering and product improvement',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    name: 'Data sharing with our partners',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
];

const dataPointGroup = [
  {
    heading: 'GM ID account and vehicle information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
  },
  {
    heading: 'GM Onstar Services information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
  },
  {
    heading: 'Vehicle Telemetry information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
  },
  {
    heading: 'Advertising Partner information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
  },
];

const requests = [];

storiesOf('Components/Permission Settings/Layout', module)
  .addDecorator(StoryRouter({}, {initialEntries: [{pathname: '/data'}]}))
  .add('Default', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout>
        <ManageData
          useCaseCategories={useCaseCategories}
          dataPointGroup={dataPointGroup}
          requests={requests}
        />
      </Layout>
    </Container>
  ))
  .add('with custom theme', () => (
    <Container boxBackground="light-2" theme={differentTheme}>
      <Layout>
        <ManageData
          useCaseCategories={useCaseCategories}
          dataPointGroup={dataPointGroup}
          requests={requests}
        />
      </Layout>
    </Container>
  ))
  .add('With Pending Requests', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout pendingRequests={2}>
        <ManageData
          useCaseCategories={useCaseCategories}
          dataPointGroup={dataPointGroup}
          requests={requests}
        />
      </Layout>
    </Container>
  ))
  .add('With Many Pending Requests', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout pendingRequests={99}>
        <ManageData
          useCaseCategories={useCaseCategories}
          dataPointGroup={dataPointGroup}
          requests={requests}
        />
      </Layout>
    </Container>
  ))
  .add('With Too Many Pending Requests', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout pendingRequests={1822064}>
        <ManageData
          useCaseCategories={useCaseCategories}
          dataPointGroup={dataPointGroup}
          requests={requests}
        />
      </Layout>
    </Container>
  ));
