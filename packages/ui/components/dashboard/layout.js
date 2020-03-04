import React from 'react';
import {useHistory} from 'react-router-dom';
import {func, string, node, any, bool} from 'prop-types';
import {Box} from 'grommet';
import {PLAN_IDS, getTierFromPlanId} from '@datawallet/constants/ccpa';
import {Logout} from 'grommet-icons';
import Menu from './menu';
import Checklist from './checklist';
import {
  ONBOARDING_SETTINGS_STEP,
  ONBOARDING_INTEGRATIONS_STEP,
} from './onboarding';

export default function Layout({
  hasViewedDevelopersPage,
  company,
  companyApiSettings,
  email,
  children,
  onDisabledItemClick,
  startTour,
  showTour,
  tourEnded,
  tourOpen,
  planId,
}) {
  const {push: redirect} = useHistory();

  if (!company) {
    return null;
  }

  const {
    name,
    settings: {
      homePageUrl,
      privacyUrl,
      phone,
      serviceHours,
      helpUrl,
      address,
      city,
      state,
      zip,
      email: customerContactEmail,
    },
    personalization,
  } = company;

  const disabled = getTierFromPlanId(planId) === PLAN_IDS.TIER_1;

  return (
    <Box fill direction="row">
      <Menu
        email={email}
        companyName={name}
        startTour={startTour}
        showTour={showTour}
        tourEnded={tourEnded}
        tourOpen={tourOpen}
        items={[
          {
            to: '/request-log',
            textId: 'menu.request-log',
            textDefault: 'Request Log',
          },
          {
            to: '/requests',
            textId: 'menu.requests',
            textDefault: 'Incoming Requests',
          },
          {
            to: '/data-mapping',
            textId: 'menu.data-mapping',
            textDefault: 'Data Mapping',
            disabled,
            children: [
              {
                to: '/data-mapping/permissions',
                textId: 'menu.permissions',
                textDefault: 'Permissions',
                disabled,
              },
              {
                to: '/data-mapping/data-objects',
                textId: 'menu.data',
                textDefault: 'Data objects',
                disabled,
              },
              {
                to: '/data-mapping/data-sources',
                textId: 'menu.data',
                textDefault: 'Data sources',
                disabled,
              },
            ],
          },
          {
            to: '/integrations',
            textId: 'menu.configure',
            textDefault: 'Integrations',
            className: ONBOARDING_INTEGRATIONS_STEP.className,
          },
          {
            to: '/branding',
            textId: 'menu.brand',
            textDefault: 'Brand',
          },
          {
            to: '/team',
            textId: 'menu.team',
            textDefault: 'Team',
          },
          {
            to: '/deploy',
            textId: 'menu.deploy',
            textDefault: 'Deploy',
          },
          {
            to: '/settings',
            textId: 'menu.settings',
            textDefault: 'Settings',
            className: ONBOARDING_SETTINGS_STEP.className,
            children: [
              {
                textId: 'menu.company-settings',
                textDefault: 'Company',
                to: '/settings/company',
              },
              {
                textId: 'menu.company-billing',
                textDefault: 'Billing',
                to: '/settings/billing',
              },
              {
                textId: 'menu.privacy-settings',
                textDefault: 'Privacy Policy',
                to: '/settings/privacy',
                disabled,
              },
              {
                textId: 'menu.developers-settings',
                textDefault: 'Developers',
                to: '/settings/developers',
              },
              {
                textId: 'menu.account-settings',
                textDefault: 'Account',
                to: '/settings/account',
              },
              {
                textId: 'menu.logout',
                textDefault: 'Log out',
                Icon: Logout,
                to: '/logout',
              },
            ],
          },
        ]}
        onDisabledItemClick={onDisabledItemClick}
      />
      {children}

      <Checklist
        company={company}
        companyApiSettings={companyApiSettings}
        items={[
          {
            textId: 'dashboard.checklist.company-information',
            textDefault: 'Setup company information',
            checked: name && homePageUrl && privacyUrl,
            onClick: () => redirect('/settings/company'),
          },
          {
            textId: 'dashboard.checklist.contact-information',
            textDefault: 'Setup contact information',
            checked: phone && serviceHours && customerContactEmail && helpUrl,
            onClick: () => redirect('/settings/company'),
          },
          {
            textId: 'dashboard.checklist.address',
            textDefault: 'Setup address',
            checked: address && city && state && zip,
            onClick: () => redirect('/settings/company'),
          },
          {
            textId: 'dashboard.checklist.integration',
            textDefault: 'Setup an integration',
            checked: Object.values(companyApiSettings).some(integration =>
              Object.values(integration).some(
                int => Object.keys(int).length > 0,
              ),
            ),
            onClick: () => redirect('/integrations'),
          },
          {
            textId: 'dashboard.checklist.branding',
            textDefault: 'Setup branding',
            checked: Object.keys(personalization).length > 0,
            onClick: () => redirect('/branding'),
          },
          {
            textId: 'dashboard.checklist.snippet',
            textDefault: 'Add snippet to your website',
            checked: hasViewedDevelopersPage,
            onClick: () => redirect('/settings/developers/snippet'),
          },
        ]}
      />
    </Box>
  );
}

Layout.defaultProps = {
  company: {
    settings: {},
  },
  companyApiSettings: {},
  hasViewedDevelopersPage: false,
  onDisabledItemClick: () => {},
  tourEnded: false,
  tourOpen: false,
};

Layout.propTypes = {
  email: string.isRequired,
  children: node.isRequired,
  company: any, // eslint-disable-line
  companyApiSettings: any, // eslint-disable-line
  hasViewedDevelopersPage: bool,
  onDisabledItemClick: func,
  showTour: bool.isRequired,
  startTour: func.isRequired,
  tourEnded: bool,
  tourOpen: bool,
  planId: string.isRequired,
};
