import React from 'react';
import {func, string, node} from 'prop-types';
import {Box} from 'grommet';
import {PLAN_IDS} from '@datawallet/constants/ccpa';
import {Logout} from 'grommet-icons';
import Menu from './menu';

export default function Layout({
  companyName,
  companyPlan,
  email,
  children,
  onDisabledItemClick,
}) {
  return (
    <Box fill direction="row">
      <Menu
        email={email}
        companyName={companyName}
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
            disabled: companyPlan === PLAN_IDS.TIER_1,
            children: [
              {
                to: '/data-mapping/permissions',
                textId: 'menu.permissions',
                textDefault: 'Permissions',
                disabled: companyPlan === PLAN_IDS.TIER_1,
              },
              {
                to: '/data-mapping/data-objects',
                textId: 'menu.data',
                textDefault: 'Data objects',
                disabled: companyPlan === PLAN_IDS.TIER_1,
              },
              {
                to: '/data-mapping/data-sources',
                textId: 'menu.data',
                textDefault: 'Data sources',
                disabled: companyPlan === PLAN_IDS.TIER_1,
              },
            ],
          },
          {
            to: '/integrations',
            textId: 'menu.configure',
            textDefault: 'Integrations',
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
            children: [
              {
                textId: 'menu.company-settings',
                textDefault: 'Company',
                to: '/settings/company',
              },
              {
                textId: 'menu.privacy-settings',
                textDefault: 'Privacy Policy',
                to: '/settings/privacy',
                disabled: companyPlan === PLAN_IDS.TIER_1,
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
    </Box>
  );
}

Layout.propTypes = {
  companyName: string.isRequired,
  email: string.isRequired,
  children: node.isRequired,
  companyPlan: string.isRequired,
  onDisabledItemClick: func.isRequired,
};
