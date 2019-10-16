import React, {useContext} from 'react';
import {func, string} from 'prop-types';
import styled from 'styled-components';
import {Box, Text, Button, ThemeContext, Image} from 'grommet';
import {NavLink} from 'react-router-dom';
import MenuButton from './button';
import FormattedText from '../../formatted-text';

const ifSmall = (size, whenSmall, whenLarge) =>
  size === 'small' ? whenSmall : whenLarge;

const HelpBox = styled(Box)`
  transition: background ease 0.3s;
  &:hover {
    color: ${props => props.theme.global.colors['dark-1']};
    background: ${props => props.theme.global.colors['light-3']};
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
  color: ${props => props.theme.global.colors.text.dark};
  width: 100%;
  height: 100%;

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
    color: ${props => props.theme.global.colors['dark-1']};
    background: ${props => props.theme.global.colors['light-2']};
  }
`;
export default function MenuItems({
  size,
  onCloseMenu = null,
  email,
  companyName,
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
              <MenuLink to="/data">
                <MenuItemBox size={size}>
                  <FormattedText
                    id="menu.data"
                    defaultMessage="Data & Permissions"
                    size={size === 'small' ? 'large' : 'medium'}
                  />
                </MenuItemBox>
              </MenuLink>
              <MenuLink to="/integrations">
                <MenuItemBox size={size}>
                  <FormattedText
                    id="menu.configure"
                    defaultMessage="Integrations"
                    size={size === 'small' ? 'large' : 'medium'}
                  />
                </MenuItemBox>
              </MenuLink>
              <MenuLink to="/branding">
                <MenuItemBox size={size}>
                  <FormattedText
                    id="menu.brand"
                    defaultMessage="Brand"
                    size={size === 'small' ? 'large' : 'medium'}
                  />
                </MenuItemBox>
              </MenuLink>
              <MenuLink to="/team">
                <MenuItemBox size={size}>
                  <FormattedText
                    id="menu.team"
                    defaultMessage="Team"
                    size={size === 'small' ? 'large' : 'medium'}
                  />
                </MenuItemBox>
              </MenuLink>
            </MenuBoxInner>
          </MenuBox>
          <MenuBox margin={{bottom: 'large'}} flex={{shrink: 0}}>
            <Shadow />
            <MenuBoxInner background="light-1">
              <MenuLink to="/history/versions">
                <MenuItemBox size={size}>
                  <FormattedText
                    id="menu.deploy"
                    defaultMessage="Version History"
                    size={size === 'small' ? 'large' : 'medium'}
                  />
                </MenuItemBox>
              </MenuLink>
            </MenuBoxInner>
          </MenuBox>
        </Box>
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
              <MenuLink to="/account">
                <MenuItemBox pad={{horizontal: '24px', vertical: 'medium'}}>
                  <Text
                    size={size === 'small' ? 'large' : 'medium'}
                    weight={500}
                  >
                    {companyName}
                  </Text>
                  <UserText color="dark-2">{email}</UserText>
                </MenuItemBox>
              </MenuLink>
            </MenuBoxInner>
          </MenuBox>
        </Box>
      </Box>
      <Box style={{position: 'fixed', bottom: 24, right: 24}}>
        <HelpBox background="light-1" round="10px" width="64px" height="34px">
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
  );
}

MenuItems.defaultProps = {
  onCloseMenu: () => {},
  email: '',
  companyName: '',
};

MenuItems.propTypes = {
  size: string.isRequired,
  onCloseMenu: func,
  email: string,
  companyName: string,
};
