import React from 'react';
import {
  func,
  string,
  node,
  any,
  arrayOf,
  shape,
  number,
  bool,
} from 'prop-types';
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
  company,
  companyApiSettings,
  checklistItems,
  email,
  children,
  onDisabledItemClick,
  startTour,
  showTour,
  tourEnded,
  tourOpen,
  planId,
}) {
  if (!company) {
    return null;
  }

  const {name} = company;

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
        items={checklistItems}
      />
    </Box>
  );
}

Layout.defaultProps = {
  company: {
    settings: {},
  },
  companyApiSettings: {},
  onDisabledItemClick: () => {},
  tourEnded: false,
  tourOpen: false,
};

Layout.propTypes = {
  email: string.isRequired,
  children: node.isRequired,
  company: any, // eslint-disable-line
  companyApiSettings: any, // eslint-disable-line
  checklistItems: arrayOf(
    shape({
      textId: string,
      textDefault: string,
      onClick: func,
      checked: func,
      trialDaysEarned: number,
    }),
  ).isRequired,
  onDisabledItemClick: func,
  showTour: bool.isRequired,
  startTour: func.isRequired,
  tourEnded: bool,
  tourOpen: bool,
  planId: string.isRequired,
};
