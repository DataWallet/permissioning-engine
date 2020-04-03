import React from 'react';
import StoryRouter from 'storybook-react-router';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import * as integrationImages from '@datawallet/ui/images/integrations';
import IntegrationContainer from '@datawallet/ui/components/dashboard/integrations/container';
import Connect from '@datawallet/ui/components/dashboard/integrations/connect';
import theme from '../../../utils/theme';
import {
  USER_PERMISSIONS_INTEGRATIONS,
  DATA_REQUESTS_INTEGRATIONS,
} from './integration-data';

function StoryContainer(props) {
  return (
    <Container
      boxBackground="light-2"
      theme={theme}
      align="center"
      pad={{top: 'xlarge'}}
      {...props}
    />
  );
}
storiesOf('Screens/Admin/Integrations/User Permissions', module)
  .addDecorator(
    StoryRouter({}, {initialEntries: [{pathname: '/integrations'}]}),
  )
  .add('Default Tier 2', () => {
    return (
      <StoryContainer>
        <IntegrationContainer
          title="User Permissions"
          baseURL="asdsad"
          subtitle="Get up to date user permissions for data uses."
          docLink="#"
          rows={USER_PERMISSIONS_INTEGRATIONS.map(x => ({...x, baseURL: ''}))}
        />
      </StoryContainer>
    );
  })
  .add('Default Tier 1', () => {
    return (
      <StoryContainer>
        <IntegrationContainer
          title="User Permissions"
          baseURL="asdsad"
          subtitle="Get up to date user permissions for data uses."
          docLink="#"
          disabled
          rows={USER_PERMISSIONS_INTEGRATIONS.map(x => ({...x, baseURL: ''}))}
        />
      </StoryContainer>
    );
  });

storiesOf('Screens/Admin/Integrations/User Permissions/Providers', module).add(
  'My Preferences',
  () => {
    return <StoryContainer>TODO</StoryContainer>;
  },
);

storiesOf('Screens/Admin/Integrations/Data Requests', module)
  .addDecorator(
    StoryRouter({}, {initialEntries: [{pathname: '/integrations'}]}),
  )
  .add('Default', () => {
    return (
      <StoryContainer>
        <IntegrationContainer
          baseURL="asdsad"
          title="Data Requests"
          subtitle="Stay on top of your users' data download, deletion, and lookup requests."
          docLink="#"
          rows={DATA_REQUESTS_INTEGRATIONS.map(x => ({...x, baseURL: ''}))}
        />
      </StoryContainer>
    );
  })
  .add('Connection missing', () => {
    return (
      <StoryContainer>
        <Connect
          name="Trello"
          srcSet={integrationImages.trello}
          onConnect={action('connect trello!')}
        />
      </StoryContainer>
    );
  });
