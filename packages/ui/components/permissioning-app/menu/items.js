import React, {useContext} from 'react';
import {func, string, number} from 'prop-types';
import styled from 'styled-components';
import {Box, Text, Button, ThemeContext, Image} from 'grommet';
import {Close} from 'grommet-icons';
import {NavLink} from 'react-router-dom';
import MenuButton from './button';
import FormattedText from '../../formatted-text';
import {HomeIcon, PermissionIcon, DataIcon} from '../../icons';

const ifSmall = (size, whenSmall, whenLarge) =>
  size === 'small' ? whenSmall : whenLarge;

const HelpBox = styled(Box)`
  transition: background ease 0.3s;
  &:hover {
    color: ${props => props.theme.global.colors['dark-1']};
    background: ${props => props.theme.global.colors['light-3']};
  }
`;

const CloseBox = styled(Box)`
  button > div > div {
    transition: background ease 0.3s;
  }
  &:hover {
    button > div > div {
      background: ${props => props.theme.global.colors['light-3']};
    }
  }
`;

// eslint-disable-next-line react/prop-types
const MenuItem = ({size, ...props}) => (
  <Box
    pad={{
      horizontal: ifSmall(size, 'xlarge', '24px'),
      vertical: ifSmall(size, 'large', '24px'),
    }}
    border={{side: 'bottom', color: 'light-2'}}
    {...props}
  />
);
const MenuItemBox = styled(MenuItem)`
  @media only screen and (min-width: 576px) {
    max-width: 240px;
  }
`;

const UserText = styled(Text)`
  overflow: hidden;
  text-overflow: ellipsis;
`;

const MenuBox = styled(Box)`
  position: relative;
  width: 100%;
  z-index: 2;
`;
const MenuBoxInner = styled(Box)`
  border-radius: 20px;
  @media only screen and (max-width: 576px) {
    ${MenuItemBox} {
      border: none;
    }
  }
  > :last-child > ${MenuItemBox} {
    border: none;
  }
`;

const Shadow = styled.div`
  position: absolute;
  transform: translate3d(0, 63%, 0);
  width: 63%;
  height: 63%;
  border-radius: 20px;
  background: rgba(0, 0, 0, 0.28);
  filter: blur(20px);
  pointer-events: none;
  align-self: center;
  & + div {
    z-index: 1;
  }

  @media only screen and (max-width: 576px) {
    display: none;
  }
`;

const activeClassName = 'active';
const MenuLink = styled(NavLink).attrs({
  activeClassName,
})`
  text-decoration: none;
  span {
    color: ${props => props.theme.global.colors['dark-2']};
  }
  width: 100%;
  height: 100%;
  transition: 0.2s all;
  svg {
    color: ${props => props.theme.global.colors['dark-2']};
  }
  &.${activeClassName} {
    span {
      color: ${props => props.theme.global.colors.text.dark};
    }
    svg {
      color: ${props => props.theme.global.colors.primary};
    }
  }
  &:first-child {
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
  }
  &:last-child {
    border-bottom-left-radius: 20px;
    border-bottom-right-radius: 20px;
  }
  transition: background ease 0.3s;
  &:hover {
    transition: 0.2s all;
    span {
      color: ${props => props.theme.global.colors['dark-1']};
    }
    svg {
      color: ${props => props.theme.global.colors.primary};
    }
  }
`;
const PendingRequestsBadge = styled(Text)`
  font-family: GT-America-Mono;
  color: ${props => props.theme.global.colors['light-1']} !important;
`;
export default function MenuItems({
  size,
  onCloseMenu = null,
  onCloseApp,
  pendingRequests,
  useCaseCategories,
  email,
}) {
  const {global: globalTheme} = useContext(ThemeContext);
  const img = globalTheme.brandSettings && globalTheme.brandSettings.logo.image;
  return (
    <>
      {size === 'small' && <MenuButton onClick={onCloseMenu} isOpen />}
      <Box
        background={size === 'small' ? 'light-1' : 'transparent'}
        height="100vh"
        pad={{top: 'xlarge', bottom: 'large', horizontal: 'xlarge'}}
        flex={{shrink: 0}}
        justify="between"
      >
        <Box
          margin={{horizontal: 'auto'}}
          justify="start"
          align="start"
          fill="vertical"
        >
          <Box
            style={{position: 'relative'}}
            margin={{bottom: 'large'}}
            align="center"
            flex={{shrink: 0}}
          >
            <Shadow />
            <Box
              background={
                globalTheme.brandSettings &&
                globalTheme.brandSettings.logo.background
              }
              round
              width="240px"
              height="153px"
              align="center"
              justify="center"
            >
              {img && (
                <Image
                  src={img}
                  alt="Company's logo"
                  width="240px"
                  height="153px"
                  style={{borderRadius: '18px'}}
                />
              )}
            </Box>
          </Box>
          <MenuBox margin={{bottom: 'large'}} flex={{shrink: 0}}>
            <Shadow />
            <MenuBoxInner background="light-1">
              <MenuLink to="/home" onClick={onCloseMenu}>
                <MenuItemBox size={size} direction="row" justify="between">
                  <Box direction="row" gap="small">
                    <HomeIcon color={globalTheme.colors.primary} />

                    <Box justify="center">
                      <FormattedText
                        id="menu.home"
                        defaultMessage="Home"
                        size={size === 'small' ? 'large' : 'medium'}
                      />
                    </Box>
                  </Box>
                  {pendingRequests > 0 && (
                    <Box align="center" justify="center">
                      <Box
                        background="primary"
                        round="50%"
                        pad={{
                          horizontal: '7px',
                          top: '2px',
                          bottom: '3px',
                        }}
                        height="21px"
                        width="21px"
                        align="end"
                      >
                        <PendingRequestsBadge color="light-1" size="small">
                          {pendingRequests > 100 ? '100+' : pendingRequests}
                        </PendingRequestsBadge>
                      </Box>
                    </Box>
                  )}
                </MenuItemBox>
              </MenuLink>
              {useCaseCategories > 0 && (
                <MenuLink to="/permissions" onClick={onCloseMenu}>
                  <MenuItemBox size={size} direction="row" gap="xsmall">
                    <PermissionIcon color={globalTheme.colors.primary} />
                    <Box justify="center">
                      <FormattedText
                        id="menu.manage-data"
                        defaultMessage="Personalization & control"
                        size={size === 'small' ? 'large' : 'medium'}
                      />
                    </Box>
                  </MenuItemBox>
                </MenuLink>
              )}
              <MenuLink to="/data" onClick={onCloseMenu}>
                <MenuItemBox size={size} direction="row" gap="small">
                  <DataIcon color={globalTheme.colors.primary} />
                  <Box justify="center">
                    <FormattedText
                      id="menu.yourData"
                      defaultMessage="Your data"
                      size={size === 'small' ? 'large' : 'medium'}
                    />
                  </Box>
                </MenuItemBox>
              </MenuLink>
              {size === 'small' && (
                <MenuLink to="/accounts" onClick={onCloseMenu}>
                  <MenuItemBox size={size}>
                    <FormattedText
                      id="menu.accounts"
                      defaultMessage="Manage accounts"
                      size={size === 'small' ? 'large' : 'medium'}
                    />
                  </MenuItemBox>
                </MenuLink>
              )}
            </MenuBoxInner>
          </MenuBox>
          {/* <MenuBox>
            <Shadow />
            <MenuBoxInner background="light-1">
              <MenuLink to="/earn">
                <MenuItemBox size={size}>
                  <FormattedText
                    id="menu.earn"
                    defaultMessage="Rewards"
                    size={size === 'small' ? 'large' : 'medium'}
                  />
                </MenuItemBox>
              </MenuLink>
            </MenuBoxInner>
          </MenuBox> */}
        </Box>
        {size === 'small' && (
          <Box
            margin={{horizontal: size === 'small' ? 'auto' : null}}
            direction="row"
            align="center"
            justify="between"
            gap="large"
          >
            <MenuBox>
              <Shadow />
              <MenuBoxInner background="light-1">
                <MenuLink to="/" onClick={onCloseApp}>
                  <MenuItemBox size={size}>
                    <FormattedText
                      id="menu.exit"
                      defaultMessage="Exit application"
                      size={size === 'small' ? 'large' : 'medium'}
                      weight={500}
                    />
                  </MenuItemBox>
                </MenuLink>
              </MenuBoxInner>
            </MenuBox>
          </Box>
        )}
        {size !== 'small' && (
          <Box
            margin={{horizontal: size === 'small' ? 'auto' : null}}
            direction="row"
            align="center"
            justify="between"
            gap="large"
          >
            <MenuBox>
              <Shadow />
              <MenuBoxInner background="light-1">
                <MenuLink to="/accounts" onClick={onCloseMenu}>
                  <MenuItemBox pad={{horizontal: '24px', vertical: 'medium'}}>
                    <FormattedText
                      id="menu.accounts"
                      defaultMessage="Manage accounts"
                      size={size === 'small' ? 'large' : 'medium'}
                      weight={500}
                    />
                    <UserText color="dark-2">{email}</UserText>
                  </MenuItemBox>
                </MenuLink>
              </MenuBoxInner>
            </MenuBox>
          </Box>
        )}
      </Box>
      {size !== 'small' && (
        <>
          <CloseBox style={{position: 'fixed', top: 24, right: 24}}>
            <Button
              plain
              onClick={onCloseApp}
              label={
                <Box direction="row" alignSelf="end" align="center">
                  <Box background="white" round="50%" pad="small">
                    <Close color="dark-1" size="small" />
                  </Box>
                </Box>
              }
            />
          </CloseBox>
          <Box style={{position: 'fixed', bottom: 24, right: 24}}>
            <HelpBox
              background="light-1"
              round="10px"
              width="64px"
              height="34px"
            >
              <MenuLink to="/help">
                <Button
                  plain
                  margin={{top: '8px', left: '16px'}}
                  label={
                    <FormattedText
                      id="menu.help"
                      defaultMessage="Help"
                      size={size === 'small' ? 'large' : 'medium'}
                      weight={500}
                    />
                  }
                />
              </MenuLink>
            </HelpBox>
          </Box>
        </>
      )}
    </>
  );
}

MenuItems.defaultProps = {
  pendingRequests: 0,
  useCaseCategories: 0,
  onCloseMenu: () => {},
  email: '',
};

MenuItems.propTypes = {
  size: string.isRequired,
  onCloseMenu: func,
  onCloseApp: func.isRequired,
  pendingRequests: number,
  useCaseCategories: number,
  email: string,
};
