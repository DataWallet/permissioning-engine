import React from 'react';
import {useHistory} from 'react-router-dom';
import {func, string, node, any} from 'prop-types';
import {Box} from 'grommet';
import {PLAN_IDS} from '@datawallet/constants/ccpa';
import checklistItems from '@datawallet/common/shared/checklist';
import {Logout} from 'grommet-icons';
import Menu from './menu';
import Checklist from './checklist';

export default function Layout({
  company,
  companyApiSettings,
  email,
  children,
  onDisabledItemClick,
}) {
  const {push: redirect} = useHistory();

  if (!company) {
    return null;
  }

  const {name, planId} = company;

  return (
    <Box fill direction="row">
      <Menu
        email={email}
        companyName={name}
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
            disabled: planId === PLAN_IDS.TIER_1,
            children: [
              {
                to: '/data-mapping/permissions',
                textId: 'menu.permissions',
                textDefault: 'Permissions',
                disabled: planId === PLAN_IDS.TIER_1,
              },
              {
                to: '/data-mapping/data-objects',
                textId: 'menu.data',
                textDefault: 'Data objects',
                disabled: planId === PLAN_IDS.TIER_1,
              },
              {
                to: '/data-mapping/data-sources',
                textId: 'menu.data',
                textDefault: 'Data sources',
                disabled: planId === PLAN_IDS.TIER_1,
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
                disabled: planId === PLAN_IDS.TIER_1,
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
        items={checklistItems.map(item => ({
          ...item,
          onClick: () => redirect(item.path),
          checked: item.checked({...company, apiSettings: companyApiSettings}),
          trialEnds: company.trialEnds,
        }))}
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
};

Layout.propTypes = {
  email: string.isRequired,
  children: node.isRequired,
  company: any, // eslint-disable-line
  companyApiSettings: any, // eslint-disable-line
  onDisabledItemClick: func,
};
