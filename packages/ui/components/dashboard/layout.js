import React, {useState, useContext, useRef} from 'react';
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
import {PLAN_IDS, getTierFromPlanId} from '@datawallet/constants/ccpa';
import {NavLink} from 'react-router-dom';
import {Box, Drop, Grid, Grommet, ThemeContext, Image, Text} from 'grommet';
import styled from 'styled-components';
import Menu from './menu';
import {
  HomeIcon,
  SettingsIcon,
  CustomizeIcon,
  DataIcon,
  PermissionIcon,
  DeveloperIcon,
  ChevronDownIcon,
} from '../icons';

import {
  ONBOARDING_SETTINGS_STEP,
  ONBOARDING_INTEGRATIONS_STEP,
} from './onboarding';
import Checklist from './checklist';
import Button from '../button';
import FormattedText from '../formatted-text';
import ExternalLink from '../external-link';

const StyledGrid = styled(Grid)`
  overflow: scroll;
`;

const StyledDrop = styled(Drop)`
  margin: 0px -5px;
  box-shadow: 0 3px 6px 0 rgba(0, 0, 0, 0.16);
  border-radius: 15px;
`;

export default function Layout({
  theme,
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
  const {global: globalTheme} = useContext(ThemeContext);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const dropDownTargetRef = useRef();
  const img = globalTheme.brandSettings && globalTheme.brandSettings.logo.image;
  if (!company) {
    return null;
  }

  const {name} = company;
  const disabled = getTierFromPlanId(planId) === PLAN_IDS.TIER_1;

  return (
    <Grid
      rows={['auto']}
      columns={['288px', 'auto']}
      style={{
        height: '100vh',
        width: '100vw',
      }}
      flex="grow"
      areas={[
        {name: 'nav', start: [0, 0], end: [0, 0]},
        {name: 'content', start: [1, 0], end: [1, 0]},
      ]}
    >
      {/* TODO: make padding large when we have the same base size for everything */}
      <Grommet theme={theme}>
        <Box
          direction="row"
          height="80px"
          pad={{top: 'medium', left: 'medium'}}
          border={{side: 'bottom', color: 'dark-3'}}
          gridArea="account"
          background="dark-2"
        >
          <Box
            round
            width="60px"
            height="40px"
            align="center"
            justify="center"
            margin={{right: 'medium'}}
          >
            {img && (
              <Image
                src={img}
                alt="Company's logo"
                width="60px"
                height="40px"
                style={{borderRadius: '5px'}}
              />
            )}
          </Box>
          <Box pad={{top: 'xsmall'}} margin={{right: 'large'}}>
            <Text>{name}</Text>
          </Box>
        </Box>
        <Box
          flex={{shrink: 0, grow: 0}}
          background="dark-2"
          gridArea="nav"
          height="100%"
          style={{overflow: 'hidden'}}
        >
          <Box pad={{top: 'medium', left: 'medium'}}>
            <Menu
              email={email}
              companyName={name}
              startTour={startTour}
              showTour={showTour}
              tourEnded={tourEnded}
              tourOpen={tourOpen}
              theme={theme}
              items={[
                {
                  to: '/home',
                  textId: 'menu.home',
                  textDefault: 'Home',
                  Icon: HomeIcon,
                },
                {
                  to: '/requests',
                  textId: 'menu.requests',
                  textDefault: 'Requests',
                  Icon: PermissionIcon,
                },
                {
                  to: '/data-mapping',
                  textId: 'menu.data-mapping',
                  textDefault: 'Data',
                  disabled,
                  Icon: DataIcon,
                  children: [
                    {
                      to: '/data-mapping/data-objects',
                      textId: 'menu.permissions',
                      textDefault: 'Data',
                    },
                    {
                      to: '/data-mapping/data-uses',
                      textId: 'menu.permissions',
                      textDefault: 'Uses',
                    },
                    {
                      to: '/data-mapping/data-sources',
                      textId: 'menu.data',
                      textDefault: 'Sources',
                    },
                  ],
                },
                {
                  to: '/branding',
                  textId: 'menu.customize',
                  textDefault: 'Customize',
                  Icon: CustomizeIcon,
                },
                {
                  to: '/developers',
                  textId: 'menu.developer',
                  textDefault: 'Developers',
                  Icon: DeveloperIcon,
                },
                {
                  to: '/settings',
                  textId: 'menu.settings',
                  textDefault: 'Settings',
                  className: ONBOARDING_SETTINGS_STEP.className,
                  Icon: SettingsIcon,
                  children: [
                    {
                      to: '/settings/company',
                      textId: 'menu.settings',
                      textDefault: 'Settings',
                      className: ONBOARDING_SETTINGS_STEP.className,
                    },
                    {
                      to: '/settings/integrations',
                      textId: 'menu.configure',
                      textDefault: 'Integrations',
                      className: ONBOARDING_INTEGRATIONS_STEP.className,
                    },
                    {
                      to: '/settings/deploy',
                      textId: 'menu.deploy',
                      textDefault: 'Deployments',
                    },
                    {
                      to: '/settings/team',
                      textId: 'menu.team',
                      textDefault: 'Team members',
                    },
                    {
                      textId: 'menu.account-settings',
                      textDefault: 'Account settings',
                      to: '/settings/account',
                    },
                    {
                      textId: 'menu.account-settings',
                      textDefault: 'Billing',
                      to: '/settings/billing',
                    },
                  ],
                },
              ]}
              onDisabledItemClick={onDisabledItemClick}
              company={company}
              companyApiSettings={companyApiSettings}
            />
          </Box>
        </Box>
      </Grommet>
      <Box gridArea="content" style={{overflow: 'scroll'}}>
        <StyledGrid
          rows={['80px', '1fr']}
          columns={['1fr']}
          areas={[
            {name: 'header', start: [0, 0], end: [0, 0]},
            {name: 'main', start: [0, 1], end: [0, 1]},
          ]}
        >
          <Grommet theme={theme}>
            <Box
              gap="medium"
              gridArea="header"
              height="80px"
              background="white"
              justify="end"
              align="center"
              direction="row"
              border={{side: 'bottom', color: 'light-5'}}
            >
              <Checklist
                company={company}
                companyApiSettings={companyApiSettings}
                items={checklistItems}
              />
              <Box direction="end" justify="end" height="100%">
                <Box border={{side: 'vertical', color: 'light-1'}} pad="medium">
                  <ExternalLink
                    href="#"
                    onClick={e => {
                      e.preventDefault();
                      startTour();
                    }}
                  >
                    <FormattedText
                      id="layout.docs-btn"
                      defaultMessage="Take the tour"
                      size="small"
                    />
                  </ExternalLink>
                </Box>
                <Box border={{side: 'vertical', color: 'light-1'}} pad="medium">
                  <ExternalLink href="mailto:support@datawallet.com">
                    <FormattedText
                      id="layout.docs-btn"
                      defaultMessage="Support"
                      size="small"
                    />
                  </ExternalLink>
                </Box>

                <Box ref={dropDownTargetRef} pad="medium">
                  <Button
                    onClick={() => setProfileMenuOpen(b => !b)}
                    plain
                    pad={0}
                    label={
                      <ChevronDownIcon
                        width="24px"
                        height="24px"
                        color="light-4"
                      />
                    }
                  />
                  {dropDownTargetRef.current && profileMenuOpen && (
                    <StyledDrop
                      align={{top: 'bottom'}}
                      target={dropDownTargetRef.current}
                      onClickOutside={() => setProfileMenuOpen(false)}
                      onEsc={() => setProfileMenuOpen(false)}
                      plain
                    >
                      <Box width="190px" round="15px" background="white">
                        <Box pad={{vertical: 'medium', horizontal: 'medium'}}>
                          <Text
                            color="dark-1"
                            wordBreak="break-word"
                            truncate
                            weight={500}
                            size="small"
                          >
                            {email}
                          </Text>
                        </Box>
                        <Box
                          pad={{vertical: 'medium', horizontal: 'medium'}}
                          border={{side: 'top', color: 'light-1'}}
                          gap="xsmall"
                        >
                          <NavLink to="/settings/account">
                            <Text size="small" color="primary" weight={500}>
                              Profile
                            </Text>
                          </NavLink>
                          <NavLink to="/logout">
                            <Text size="small" color="primary" weight={500}>
                              Logout
                            </Text>
                          </NavLink>
                        </Box>
                      </Box>
                    </StyledDrop>
                  )}
                </Box>
              </Box>
            </Box>
          </Grommet>
          {/* TODO : Change background to  light-1 after adjusting theme */}
          <Box
            pad={{top: '40px', bottom: '56px', horizontal: '32px'}}
            background="#efeff4"
            gridArea="main"
            style={{overflow: 'scroll'}}
          >
            {children}
          </Box>
        </StyledGrid>
      </Box>
    </Grid>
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
  theme: {},
};

Layout.propTypes = {
  theme: any, // eslint-disable-line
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
