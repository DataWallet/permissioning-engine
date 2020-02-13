import React, {useState, useEffect} from 'react';
import {useHistory} from 'react-router-dom';
import {func, string, node} from 'prop-types';
import {Box} from 'grommet';
import {Checkmark} from 'grommet-icons';
import {PLAN_IDS} from '@datawallet/constants/ccpa';
import {Logout} from 'grommet-icons';
import Menu from './menu';
import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';
import {SuccessCheckmark} from '../data-upload/file-uploaded';
import usePrevious from '../../hooks/use-previous';

export default function Layout({
  hasViewedDevelopersPage,
  company,
  companyApiSettings,
  email,
  children,
  onDisabledItemClick,
}) {
  if (!company) {
    return null;
  }

  const {push: redirect} = useHistory();

  const {name: companyName, planId: companyPlan} = company;
  const {
    settings: {
      name,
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

  const items = [
    {
      text: 'Setup company information',
      checked: name && homePageUrl && privacyUrl,
      onClick: () => redirect('/settings/company'),
    },
    {
      text: 'Setup contact information',
      checked: phone && serviceHours && customerContactEmail && helpUrl,
      onClick: () => redirect('/settings/company'),
    },
    {
      text: 'Setup address',
      checked: address && city && state && zip,
      onClick: () => redirect('/settings/company'),
    },
    {
      text: 'Setup an integration',
      checked: Object.values(companyApiSettings).some(integration =>
        Object.values(integration).some(int => Object.keys(int).length > 0),
      ),
      onClick: () => redirect('/integrations'),
    },
    {
      text: 'Setup branding',
      checked: Object.keys(personalization).length > 0,
      onClick: () => redirect('/branding'),
    },
    {
      text: 'Add snippet to your website',
      checked: hasViewedDevelopersPage,
      onClick: () => redirect('/'),
    },
  ];

  const isChecklistComplete = items.every(({checked}) => checked);
  const wasChecklistComplete = usePrevious(isChecklistComplete);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (wasChecklistComplete === undefined) {
      return;
    }

    if (isChecklistComplete && !wasChecklistComplete) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 2000);
    }
  }, [isChecklistComplete, wasChecklistComplete]);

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

      <Box style={{position: 'absolute', right: '24px', bottom: '48px'}}>
        <RoundedBox
          render={() => {
            if (!company.id || !companyApiSettings) {
              return null;
            }

            if (wasChecklistComplete === undefined) {
              return null;
            }

            if (isChecklistComplete && wasChecklistComplete) {
              if (isAnimating) {
                return (
                  <Box pad="large">
                    <Box pad="small">
                      <SuccessCheckmark />
                    </Box>
                  </Box>
                );
              }

              return null;
            }

            return (
              <Box pad="small">
                {items.map(i => {
                  if (i.checked) {
                    return (
                      <Box
                        pad="small"
                        gap="small"
                        direction="row"
                        align="center"
                      >
                        <Checkmark size="small" color="green" />
                        <FormattedText
                          id={i.text}
                          defaultMessage={i.text}
                          color="dark-3"
                          style={{textDecoration: 'line-through'}}
                        />
                      </Box>
                    );
                  }

                  return (
                    <Box pad="small" onClick={i.onClick}>
                      <FormattedText
                        id={i.text}
                        defaultMessage={i.text}
                        color="dark-1"
                      />
                    </Box>
                  );
                })}
              </Box>
            );
          }}
        />
      </Box>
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
