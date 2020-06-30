import React, {useEffect} from 'react';
import {useLocation} from 'react-router';
import {Route, Redirect} from 'react-router-dom';
import IntegrationContainer from '@datawallet/ui/components/dashboard/integrations/container';
import Content from '@datawallet/ui/components/dashboard/content';
import Connect from '@datawallet/ui/components/dashboard/integrations/connect';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import {ACTIONS} from '@datawallet/constants/cosmos';
import usePrevious from '@datawallet/ui/hooks/use-previous';
import {getTierFromPlanId, PLAN_IDS} from '@datawallet/constants/ccpa';
import {
  DATA_REQUESTS_INTEGRATIONS,
  USER_PERMISSIONS_INTEGRATIONS,
} from '../utils/integrations';
import Company from '../state/company';
import Authentication from '../state/authentication';
import Notifications from '../state/notifications';
import OnboardingState, {ONBOARDING_NEXT} from '../state/onboarding';
import * as integrationTypes from './providers';
import Subscription from '../state/subscription';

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

const API_NAME = {
  [ACTIONS.LOOKUP]: 'Categories',
  [ACTIONS.DOWNLOAD]: 'Download',
  [ACTIONS.DELETE]: 'Deletion',
  [ACTIONS.PERMISSIONS]: 'Permissions',
  [ACTIONS.DO_NOT_SELL]: 'Do Not Sell',
  [ACTIONS.RECTIFY]: 'Rectification',
};

const SECTIONS = {
  permissions: [ACTIONS.PERMISSIONS],
  requests: [
    ACTIONS.DOWNLOAD,
    ACTIONS.DELETE,
    ACTIONS.LOOKUP,
    ACTIONS.DO_NOT_SELL,
    ACTIONS.RECTIFY,
  ],
};

export default function Integrations() {
  const {pathname} = useLocation();
  const prevPathname = usePrevious(pathname);
  const {session} = Authentication.useContainer();
  const {
    company,
    apiSettings,
    fetchApiSettings,
    fetchCompany,
  } = Company.useContainer();
  const {subscription} = Subscription.useContainer();
  const disabled =
    !subscription || getTierFromPlanId(subscription.planId) === PLAN_IDS.TIER_1;
  const {notify} = Notifications.useContainer();
  const {nextStep, prevStep, action, tourOpen} = OnboardingState.useContainer();

  useEffect(() => {
    if (prevPathname && prevPathname !== pathname) {
      fetchApiSettings();
      fetchCompany();
    }
  }, [fetchApiSettings, fetchCompany, pathname, prevPathname]);

  return (
    <Content>
      <Route
        exact
        path="/settings/integrations"
        render={() => (
          <>
            <IntegrationContainer
              baseURL="/settings/integrations/requests"
              title="Data Requests"
              subtitle="Stay on top of your users' data download, deletion, and lookup requests."
              docLink="https://admin-docs.datawallet.com"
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
              baseURL="/settings/integrations/permissions"
              title="User Permissions"
              subtitle="Get up to date user permissions for data uses."
              docLink="https://admin-docs.datawallet.com"
              disabled={disabled}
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
          </>
        )}
      />
      <Route path="/settings/integrations/:integrationType/:integration/:requestType?">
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
            return <Redirect to="/settings/integrations" />;
          }

          const CONNECT_PATH = 'connect';
          if (requestType === CONNECT_PATH) {
            const connected =
              company &&
              company.activeThirdPartyAccounts &&
              company.activeThirdPartyAccounts.includes(integration);

            if (connected && tourOpen) {
              if (action === ONBOARDING_NEXT) nextStep();
              else prevStep();
            }
            return (
              <Connect
                {...config}
                connected={connected}
                onConnect={() => {
                  if (tourOpen) {
                    nextStep();
                  }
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
                to={`/settings/integrations/${integrationType}/${integration}/${CONNECT_PATH}`}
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
