import React, {useContext} from 'react';
import {func, string, number} from 'prop-types';
import styled from 'styled-components';
import {Box, Text, Button, ThemeContext, Image} from 'grommet';
import {LinkPrevious} from 'grommet-icons';
import {NavLink} from 'react-router-dom';
import MenuButton from './button';
import FormattedText from '../../formatted-text';

const ifSmall = (size, whenSmall, whenLarge) =>
  size === 'small' ? whenSmall : whenLarge;

const Separator = props => (
  <Box fill="horizontal" border={{side: 'bottom'}} {...props} />
);

// eslint-disable-next-line react/prop-types
const MenuItem = ({size, ...props}) => (
  <Box
    pad={{
      horizontal: ifSmall(size, 'large', 'medium'),
      vertical: ifSmall(size, 'medium', 'small'),
    }}
    round="13px"
    {...props}
  />
);
const MenuItemBox = styled(MenuItem)``;

const Shadow = styled.div`
  position: absolute;
  top: 50%;
  width: 63%;
  height: 63%;
  border-radius: 24px;
  background: rgba(0, 0, 0, 0.28);
  filter: blur(21px);
  & + div {
    z-index: 1;
  }
`;

const activeClassName = 'active';
const MenuLink = styled(NavLink).attrs({
  activeClassName,
})`
  text-decoration: none;
  color: ${props => props.theme.global.colors.text.dark};
  width: 100%;
  &.${activeClassName} > ${MenuItemBox} {
    background: ${props => props.theme.global.colors['light-2']};
  }
`;
export default function MenuItems({
  size,
  onCloseMenu = null,
  onCloseApp,
  pendingRequests,
}) {
  const {global: globalTheme} = useContext(ThemeContext);
  let srcSet;
  if (globalTheme.brandAssets.logo) {
    srcSet = Object.keys(globalTheme.brandAssets.logo)
      .map(srcSize => `${globalTheme.brandAssets.logo[srcSize]} ${srcSize}`)
      .join(', ');
  }
  return (
    <>
      {size === 'small' && <MenuButton onClick={onCloseMenu} isOpen />}
      <Box
        background="light-1"
        height="100vh"
        pad={{horizontal: 'xlarge'}}
        flex={{shrink: 0}}
      >
        <Box
          pad={{top: '96px', bottom: '64px'}}
          margin={{horizontal: 'auto'}}
          justify="around"
          align="start"
          fill="vertical"
          gap={ifSmall(size, 'large', 'medium')}
        >
          <Box
            style={{position: 'relative'}}
            margin={{bottom: 'large'}}
            align="center"
            flex={{shrink: 0}}
          >
            <Shadow />
            <Box
              background="primary"
              round
              width="240px"
              height="153px"
              align="center"
              justify="center"
            >
              {srcSet && <Image srcSet={srcSet} alt="Company's logo" />}
            </Box>
          </Box>
          <MenuLink to="/data">
            <MenuItemBox size={size}>
              <FormattedText
                id="menu.manage-data"
                defaultMessage="Manage your data"
                size="large"
              />
            </MenuItemBox>
          </MenuLink>
          <MenuLink to="/identity">
            <MenuItemBox size={size}>
              <FormattedText
                id="menu.manage-identity"
                defaultMessage="Manage your Identity"
                size="large"
              />
            </MenuItemBox>
          </MenuLink>
          <MenuLink to="/earn">
            <MenuItemBox size={size}>
              <FormattedText
                id="menu.earn"
                defaultMessage="Earn Rewards"
                size="large"
              />
            </MenuItemBox>
          </MenuLink>
          <MenuLink to="/activity">
            <MenuItemBox size={size}>
              <FormattedText
                id="menu.activity"
                defaultMessage="Activity"
                size="large"
              />
            </MenuItemBox>
          </MenuLink>
          <MenuLink to="/requests">
            <MenuItemBox size={size} direction="row" align="center" gap="small">
              <FormattedText
                id="menu.requests"
                defaultMessage="Requests"
                size="large"
              />
              {pendingRequests > 0 && (
                <Box
                  background="primary"
                  round
                  pad={{horizontal: ifSmall(size, 'small', 'xsmall')}}
                >
                  <Text color="light-1" size="small">
                    <strong>
                      {pendingRequests > 100 ? '100+' : pendingRequests}
                    </strong>
                  </Text>
                </Box>
              )}
            </MenuItemBox>
          </MenuLink>
          <Separator pad={{bottom: 'medium'}} />
          <MenuLink to="/help">
            <MenuItemBox size={size}>
              <FormattedText
                id="menu.help"
                defaultMessage="Help"
                size="large"
              />
            </MenuItemBox>
          </MenuLink>
          <Separator pad={{top: 'xlarge', bottom: 'medium'}} />
          <MenuItemBox size={size} direction="row" align="center" gap="small">
            <LinkPrevious color="black" size="small" />
            <Button
              plain
              onClick={onCloseApp}
              label={
                <FormattedText
                  id="menu.back"
                  defaultMessage="Back to GM"
                  size="large"
                />
              }
            />
          </MenuItemBox>
        </Box>
      </Box>
    </>
  );
}

MenuItems.defaultProps = {
  pendingRequests: 0,
  onCloseMenu: () => {},
};

MenuItems.propTypes = {
  size: string.isRequired,
  onCloseMenu: func,
  onCloseApp: func.isRequired,
  pendingRequests: number,
};
