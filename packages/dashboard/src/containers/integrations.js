import React from 'react';
import {Route, Redirect} from 'react-router-dom';
import IntegrationContainer from '@datawallet/ui/components/dashboard/integrations/container';
import Content from '@datawallet/ui/components/dashboard/content';
import Connect from '@datawallet/ui/components/dashboard/integrations/connect';
import {DASHBOARD_BACK_END_URL} from '@datawallet/constants/urls';
import {DATA_REQUESTS_INTEGRATIONS} from '../utils/integrations';
import User from '../state/user';
import Authentication from '../state/authentication';
import * as providers from './providers';

/**
 * @type {{
 * name: string
 * apiName: keyof DATA_REQUESTS_INTEGRATIONS
 * description: string
 * highlighted: boolean
 * partner: boolean
 * srcSet: string[]
 * }[]}
 */
const availableConfigurations = [
  DATA_REQUESTS_INTEGRATIONS.atlassian,
  DATA_REQUESTS_INTEGRATIONS.salesforce,
  DATA_REQUESTS_INTEGRATIONS.trello,
];

export default function Integrations() {
  const {session} = Authentication.useContainer();
  const {user} = User.useContainer();

  return (
    <Content>
      <Route
        exact
        path="/integrations"
        render={() => (
          <>
            <IntegrationContainer
              baseURL="/integrations"
              title="User Permissions"
              subtitle="Get up to date user permissions for data uses."
              docLink="https://example.com/todo"
              rows={[]}
            />
            <IntegrationContainer
              baseURL="/integrations"
              title="Data Requests"
              subtitle="Stay on top of your users' data download, deletion, and lookup requests."
              docLink="https://example.com/todo"
              rows={availableConfigurations
                .map(config => ({
                  ...config,
                  activeItems: [],
                  isConnected: Boolean(user[config.apiName]),
                }))
                .sort((a, b) => Number(b.isConnected) - Number(a.isConnected))}
            />
          </>
        )}
      />
      <Route path="/integrations/:integration/:requestType?">
        {({match}) => {
          if (!match) {
            return null;
          }
          const {integration} = match.params;
          const config = availableConfigurations.find(
            x => integration === x.apiName,
          );
          if (!config) {
            return <Redirect to="/integrations" />;
          }
          if (!user[integration]) {
            return (
              <Connect
                {...config}
                onConnect={() => {
                  const redirectUrl = `${DASHBOARD_BACK_END_URL}/auth/${config.apiName}`;
                  window.location.href = `${redirectUrl}?token=${session.token}`;
                }}
              />
            );
          }
          const Container = providers[config.apiName];
          if (!Container) {
            throw new Error(`No container for provider ${config.apiName} yet`);
          }

          return <Container />;
        }}
      </Route>
    </Content>
  );
}
