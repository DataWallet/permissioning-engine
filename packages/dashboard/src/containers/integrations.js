import React, {useEffect} from 'react';
import {useLocation} from 'react-router';
import {Route, Redirect} from 'react-router-dom';
import IntegrationContainer from '@datawallet/ui/components/dashboard/integrations/container';
import Content from '@datawallet/ui/components/dashboard/content';
import Connect from '@datawallet/ui/components/dashboard/integrations/connect';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {
  DATA_REQUESTS_INTEGRATIONS,
  USER_PERMISSIONS_INTEGRATIONS,
  DO_NOT_SELL_INTEGRATIONS,
} from '../utils/integrations';
import Company from '../state/company';
import Authentication from '../state/authentication';
import Notifications from '../state/notifications';
import * as integrationTypes from './providers';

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
  DATA_REQUESTS_INTEGRATIONS.webhooks,
  DATA_REQUESTS_INTEGRATIONS.salesforce,
  DATA_REQUESTS_INTEGRATIONS.trello,
];
const availablePermissionsConfigurations = [
  USER_PERMISSIONS_INTEGRATIONS.webhooks,
  USER_PERMISSIONS_INTEGRATIONS.hubspot,
  // USER_PERMISSIONS_INTEGRATIONS.salesforce,
];
const availableDoNotSellConfigurations = [DO_NOT_SELL_INTEGRATIONS.trello];

const API_NAME = {
  [ACTIONS.LOOKUP]: 'Categories',
  [ACTIONS.DOWNLOAD]: 'Download',
  [ACTIONS.DELETE]: 'Deletion',
  [ACTIONS.PERMISSIONS]: 'Permissions',
  [ACTIONS.DO_NOT_SELL]: 'Do Not Sell',
};

const SECTIONS = {
  permissions: [ACTIONS.PERMISSIONS],
  requests: [ACTIONS.DOWNLOAD, ACTIONS.DELETE, ACTIONS.LOOKUP],
  doNotSell: [ACTIONS.DO_NOT_SELL],
};

export default function Integrations() {
  const {pathname} = useLocation();
  const {session} = Authentication.useContainer();
  const {
    company,
    apiSettings,
    fetchApiSettings,
    fetchCompany,
  } = Company.useContainer();
  const {notify} = Notifications.useContainer();

  useEffect(() => {
    fetchApiSettings();
    fetchCompany();
  }, [fetchApiSettings, fetchCompany, pathname]);

  return (
    <Content>
      <Route
        exact
        path="/integrations"
        render={() => (
          <>
            <IntegrationContainer
              baseURL="/integrations/permissions"
              title="User Permissions"
              subtitle="Get up to date user permissions for data uses."
              docLink="https://example.com/todo"
              rows={availablePermissionsConfigurations.map(config => ({
                ...config,
                activeItems: Object.keys(apiSettings[config.apiName] || {})
                  .filter(x => SECTIONS.permissions.includes(x))
                  .map(x => `${API_NAME[x]} Requests`),
                expired:
                  company &&
                  company.expiredThirdPartyAccounts &&
                  company.expiredThirdPartyAccounts.includes(config.apiName),
                isConnected:
                  company &&
                  company.activeThirdPartyAccounts &&
                  company.activeThirdPartyAccounts.includes(config.apiName),
              }))}
            />
            <IntegrationContainer
              baseURL="/integrations/requests"
              title="Data Requests"
              subtitle="Stay on top of your users' data download, deletion, and lookup requests."
              docLink="https://example.com/todo"
              rows={availableConfigurations
                .map(config => ({
                  ...config,
                  activeItems: Object.keys(apiSettings[config.apiName] || {})
                    .filter(x => SECTIONS.requests.includes(x))
                    .map(x => `${API_NAME[x]} Requests`),
                  expired:
                    company &&
                    company.expiredThirdPartyAccounts &&
                    company.expiredThirdPartyAccounts.includes(config.apiName),
                  isConnected:
                    company &&
                    company.activeThirdPartyAccounts &&
                    company.activeThirdPartyAccounts.includes(config.apiName),
                }))
                .sort((a, b) => Number(b.isConnected) - Number(a.isConnected))}
            />
            <IntegrationContainer
              baseURL="/integrations/sale"
              title="Do Not Sell"
              subtitle="Handle do not sell requests from your users."
              docLink="https://example.com/todo"
              rows={availableDoNotSellConfigurations
                .map(config => ({
                  ...config,
                  activeItems: Object.keys(apiSettings[config.apiName] || {})
                    .filter(x => SECTIONS.doNotSell.includes(x))
                    .map(x => `${API_NAME[x]} Requests`),
                  expired:
                    company &&
                    company.expiredThirdPartyAccounts &&
                    company.expiredThirdPartyAccounts.includes(config.apiName),
                  isConnected:
                    company &&
                    company.activeThirdPartyAccounts &&
                    company.activeThirdPartyAccounts.includes(config.apiName),
                }))
                .sort((a, b) => Number(b.isConnected) - Number(a.isConnected))}
            />
          </>
        )}
      />
      <Route path="/integrations/:integrationType/:integration/:requestType?">
        {({match}) => {
          if (!company || !match) {
            return null;
          }
          const {integration, requestType, integrationType} = match.params;
          const isIntegration = config => config.apiName === integration;

          const config =
            availableConfigurations.find(isIntegration) ||
            availablePermissionsConfigurations.find(isIntegration);

          if (!config) {
            return <Redirect to="/integrations" />;
          }

          const CONNECT_PATH = 'connect';
          if (requestType === CONNECT_PATH) {
            return (
              <Connect
                {...config}
                onConnect={() => {
                  const redirectUrl = `${ADMIN_SERVICE_URL}/auth/${integrationType}/${config.apiName}`;
                  window.location.href = `${redirectUrl}?token=${session.token}`;
                }}
              />
            );
          }

          if (
            (company &&
              company.activeThirdPartyAccounts &&
              !company.activeThirdPartyAccounts.includes(integration)) ||
            (company.expiredThirdPartyAccounts &&
              company.expiredThirdPartyAccounts.includes(integration))
          ) {
            return (
              <Redirect
                to={`/integrations/${integrationType}/${integration}/${CONNECT_PATH}`}
              />
            );
          }

          const Container = integrationTypes[integrationType][config.apiName];
          if (!Container) {
            throw new Error(`No container for provider ${config.apiName} yet`);
          }

          return (
            <Container
              onSave={() =>
                notify({
                  message: `${config.name} configuration updated successfully!`,
                  type: 'SUCCESS',
                })
              }
              onRemove={() =>
                notify({
                  message: `${config.name} configuration removed successfully!`,
                  type: 'SUCCESS',
                })
              }
            />
          );
        }}
      </Route>
    </Content>
  );
}
