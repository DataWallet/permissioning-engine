import React from 'react';
import StoryRouter from 'storybook-react-router';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui';
import * as integrationImages from '@datawallet/ui/images/integrations';
import IntegrationContainer from '@datawallet/ui/components/dashboard/integrations/container';
import DataRequest from '@datawallet/ui/components/dashboard/integrations/data-request';
import Connect from '@datawallet/ui/components/dashboard/integrations/connect';
import theme from '../../../utils/theme';

const USER_PERMISSIONS_INTEGRATIONS = [
  {
    name: 'Permissions Webhooks',
    apiName: 'webhooks',
    description:
      'Webhooks allows Datawallet to send POST requests to user-configured URLs in order to send them a notification about it. .',
    highlighted: true,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.webhooks,
    isConnected: true,
  },
  {
    name: 'MyPreferences',
    apiName: 'mypreferences',
    description: 'Enhance personalization and ensure compliance.',
    highlighted: false,
    partner: true,
    activeItems: [],
    srcSet: integrationImages.onepoint,
    isConnected: true,
  },
  {
    name: 'Salesforce',
    apiName: 'salesforce',
    description:
      'Salesforce Sync your customers data use permissions directly to Salesforce.',
    highlighted: false,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.salesforce,
    isConnected: true,
  },
  {
    name: 'Oracle',
    apiName: 'oracle',
    description:
      'Oracle Sync your customers data use permissions directly to Oracle.',
    highlighted: false,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.oracle,
  },
  {
    name: 'SAP',
    apiName: 'sap',
    description:
      'SAP Sync your customers data use permissions directly to SAP.',
    highlighted: false,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.sap,
  },
];
const DATA_REQUESTS_INTEGRATIONS = [
  {
    name: 'Data Request Webhooks',
    apiName: 'webhooks',
    description:
      'Webhooks allows Datawallet to send POST requests to user-configured URLs in order to send them a notification about it.',
    highlighted: true,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.webhooks,
    isConnected: true,
  },
  {
    name: 'One Point',
    apiName: 'onepoint',
    description: 'Enhance personalization and ensure compliance.',
    highlighted: false,
    partner: true,
    activeItems: ['Deletion Requests', 'Download Requests'],
    srcSet: integrationImages.onepoint,
    isConnected: true,
  },
  {
    name: 'Trello',
    apiName: 'trello',
    description:
      'Sync your requests between Datawallet and Trello with this power-up.',
    highlighted: false,
    partner: false,
    activeItems: ['Lookup Requests'],
    srcSet: integrationImages.trello,
    isConnected: true,
  },
  {
    name: 'Salesforce',
    apiName: 'salesforce',
    description:
      'Sync your requests between Datawallet and Salesforce with this connector.',
    highlighted: false,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.salesforce,
    isConnected: true,
  },
  {
    name: 'Jira',
    apiName: 'jira',
    description:
      'Sync your requests between Datawallet and Jira with this connector.',
    highlighted: false,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.jira,
  },
  {
    name: 'Zapier',
    apiName: 'zapier',
    description:
      'Sync your requests between Datawallet and 1000+ apps with automated workflows using Zapier.',
    highlighted: false,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.zapier,
  },
  {
    name: 'Zendesk',
    apiName: 'zendesk',
    description:
      'Sync your requests between Datawallet and Zendesk with this app.',
    highlighted: false,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.zendesk,
  },
  {
    name: 'Slack',
    apiName: 'slack',
    description: 'Stay up to date on request status right from Slack.',
    highlighted: false,
    partner: false,
    activeItems: [],
    srcSet: integrationImages.slack,
  },
];

storiesOf('Screens/Admin/Integrations/User Permissions', module)
  .addDecorator(
    StoryRouter({}, {initialEntries: [{pathname: '/integrations'}]}),
  )
  .add('Default', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <IntegrationContainer
          title="User Permissions"
          subtitle="Get up to date user permissions for data uses."
          docLink="#"
          rows={USER_PERMISSIONS_INTEGRATIONS}
        />
      </Container>
    );
  });

storiesOf('Screens/Admin/Integrations/Data Requests', module)
  .addDecorator(
    StoryRouter({}, {initialEntries: [{pathname: '/integrations'}]}),
  )
  .add('Default', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <IntegrationContainer
          title="Data Requests"
          subtitle="Stay on top of your users' data download, deletion, and lookup requests."
          docLink="#"
          rows={DATA_REQUESTS_INTEGRATIONS}
        />
      </Container>
    );
  })
  .add('Connection missing', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Connect
          name="Trello"
          srcSet={integrationImages.trello}
          onConnect={action('connect trello!')}
        />
      </Container>
    );
  })
  .add('DOWNLOAD Requests', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <DataRequest apiName="trello" srcSet={integrationImages.trello} />
      </Container>
    );
  })
  .add('DOWNLOAD already in use by another', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        TODO
      </Container>
    );
  });
