import React from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import ManageData from '@datawallet/ui/screens/manage-data';
import {action} from '@storybook/addon-actions';
import theme, {differentTheme} from '../../../utils/theme';

const useCaseCategories = [
  {
    id: 'marketing',
    name: 'Marketing and communications',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    id: 'emergency',
    name: 'Emergency Services',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    id: 'location',
    name: 'Location Services',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    id: 'engineering',
    name: 'Engineering and product improvement',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    id: 'sharing',
    name: 'Data sharing with our partners',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
];

const dataPointGroups = [
  {
    id: 'id',
    heading: 'ACME ID account and vehicle information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
  },
  {
    id: 'onstar',
    heading: 'ACME Services information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
  },
  {
    id: 'telemetry',
    heading: 'Vehicle Telemetry information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
  },
  {
    id: 'ads',
    heading: 'Advertising Partner information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
  },
];

const requests = [];

const onCloseApp = action('close-app');
const onDataPointChange = action('data-point-change');

storiesOf('Components/Permission Settings/Layout', module)
  .addDecorator(StoryRouter({}, {initialEntries: [{pathname: '/data'}]}))
  .add('Default', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout pendingRequests={1} onCloseApp={onCloseApp}>
        <ManageData
          companyName="Storybook Corp"
          useCaseCategories={useCaseCategories}
          dataPointGroups={dataPointGroups}
          onDataPointChange={onDataPointChange}
          requests={requests}
        />
      </Layout>
    </Container>
  ))
  .add('with custom theme', () => (
    <Container boxBackground="light-2" theme={differentTheme}>
      <Layout onCloseApp={onCloseApp}>
        <ManageData
          companyName="Storybook Corp"
          useCaseCategories={useCaseCategories}
          dataPointGroups={dataPointGroups}
          onDataPointChange={onDataPointChange}
          requests={requests}
        />
      </Layout>
    </Container>
  ))
  .add('With Pending Requests', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout pendingRequests={2} onCloseApp={onCloseApp}>
        <ManageData
          companyName="Storybook Corp"
          useCaseCategories={useCaseCategories}
          dataPointGroups={dataPointGroups}
          onDataPointChange={onDataPointChange}
          requests={requests}
        />
      </Layout>
    </Container>
  ))
  .add('With Many Pending Requests', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout pendingRequests={99} onCloseApp={onCloseApp}>
        <ManageData
          companyName="Storybook Corp"
          useCaseCategories={useCaseCategories}
          dataPointGroups={dataPointGroups}
          onDataPointChange={onDataPointChange}
          requests={requests}
        />
      </Layout>
    </Container>
  ))
  .add('With Too Many Pending Requests', () => (
    <Container boxBackground="light-2" theme={theme}>
      <Layout pendingRequests={1822064} onCloseApp={onCloseApp}>
        <ManageData
          companyName="Storybook Corp"
          useCaseCategories={useCaseCategories}
          dataPointGroups={dataPointGroups}
          onDataPointChange={onDataPointChange}
          requests={requests}
        />
      </Layout>
    </Container>
  ));
