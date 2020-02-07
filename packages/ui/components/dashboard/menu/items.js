import React, {useContext} from 'react';
import {func, string, arrayOf, oneOf, bool, shape} from 'prop-types';
import styled from 'styled-components';
import {Box, Button, ThemeContext, Image, Text} from 'grommet';
import {NavLink} from 'react-router-dom';
import MenuButton from './button';
import FormattedText from '../../formatted-text';
import ProfileButton from './profile-button';

const HelpBox = styled(Box)`
  transition: background ease 0.3s;
  &:hover {
    color: ${props => props.theme.global.colors['dark-1']};
    background: ${props => props.theme.global.colors['light-3']};
  }
`;

const MenuBox = styled(Box)`
  position: relative;
  width: 100%;
  z-index: 2;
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
  & ~ div:last-child {
    z-index: 1;
  }

  @media only screen and (max-width: 576px) {
    display: none;
  }
`;

const MenuLink = styled(NavLink)`
  span {
    color: ${props => props.theme.global.colors['dark-2']};
  }
  &.active {
    span {
      color: ${props => props.theme.global.colors['dark-1']};
    }
  }
  &:hover {
    span {
      color: ${props => props.theme.global.colors['dark-1']};
    }
  }
`;

const ProBadge = () => (
  <Box
    background="primary"
    round="xsmall"
    pad={{horizontal: '4px', vertical: '2px'}}
  >
    <Text size="8px" color="light-1" weight="bold" style={{lineHeight: '8px'}}>
      PRO
    </Text>
  </Box>
);

export default function MenuItems({
  size,
  onCloseMenu = null,
  email,
  companyName,
  items,
  profileItems,
  onDisabledItemClick,
}) {
  const {global: globalTheme} = useContext(ThemeContext);
  const img = globalTheme.brandSettings && globalTheme.brandSettings.logo.image;
  return (
    <>
      {size === 'small' && <MenuButton onClick={onCloseMenu} isOpen />}
      <Box
        background={size === 'small' ? 'light-1' : 'transparent'}
        height="100vh"
        pad={{top: 'xlarge', bottom: 'large', horizontal: 'large'}}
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
          <Box
            round="medium"
            gap="medium"
            background="light-1"
            pad={{left: 'medium', vertical: 'medium', right: 'medium'}}
            width="240px"
          >
            {items.map(({to, textId, textDefault, disabled}) => {
              if (disabled) {
                return (
                  <Box
                    key={textId}
                    onClick={() => onDisabledItemClick()}
                    justify="between"
                    align="center"
                    direction="row"
                  >
                    <FormattedText
                      id={textId}
                      defaultMessage={textDefault}
                      color="dark-3"
                    />
                    <ProBadge />
                  </Box>
                );
              }

              return (
                <MenuLink key={textId} to={to}>
                  <FormattedText id={textId} defaultMessage={textDefault} />
                </MenuLink>
              );
            })}
          </Box>
        </Box>
        <Box
          margin={{horizontal: size === 'small' ? 'auto' : null}}
          direction={size === 'small' ? 'column' : 'row'}
          align="center"
          justify="between"
          gap="large"
        >
          <MenuBox>
            <Shadow />
            <ProfileButton
              email={email}
              companyName={companyName}
              items={profileItems}
              onDisabledItemClick={onDisabledItemClick}
            />
          </MenuBox>
        </Box>
      </Box>
      <Box
        style={
          size === 'small' ? null : {position: 'fixed', bottom: 24, right: 24}
        }
      >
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
  items: [],
  profileItems: [],
  onDisabledItemClick: () => {},
};

const itemShape = arrayOf(
  shape({
    textDefault: string,
    textId: string,
    to: string,
    disabled: oneOf(bool, undefined),
  }),
);

MenuItems.propTypes = {
  size: string.isRequired,
  onCloseMenu: func,
  email: string,
  companyName: string,
  items: itemShape,
  profileItems: itemShape,
  onDisabledItemClick: func,
};
