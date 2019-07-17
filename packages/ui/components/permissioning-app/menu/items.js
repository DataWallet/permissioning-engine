import React from 'react';
import {func, string, number} from 'prop-types';
import styled from 'styled-components';
import {Box, Text, Heading, Button} from 'grommet';
import {LinkPrevious} from 'grommet-icons';
import {NavLink} from 'react-router-dom';
import {FormattedMessage} from 'react-intl';
import MenuButton from './button';

const ifSmall = (size, whenSmall, whenLarge) =>
  size === 'small' ? whenSmall : whenLarge;

const Separator = props => (
  <Box fill="horizontal" border={{side: 'bottom'}} {...props} />
);

const MenuText = props => <Text size="large" {...props} />;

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
  color: #000;
  width: 100%;
  &.${activeClassName} > ${MenuItemBox} {
    background: #efeff4; /*TODO*/
  }
`;
export default function MenuItems({
  size,
  onCloseMenu = null,
  onCloseApp,
  pendingRequests,
}) {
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
              <Heading color="white">GM</Heading>
            </Box>
          </Box>
          <MenuLink to="/" exact>
            <MenuItemBox size={size}>
              <FormattedMessage
                id="menu.manage-data"
                defaultMessage="Manage your data"
                tagName={MenuText}
              />
            </MenuItemBox>
          </MenuLink>
          <MenuLink to="/identity">
            <MenuItemBox size={size}>
              <FormattedMessage
                id="menu.manage-identity"
                defaultMessage="Manage your Identity"
                tagName={MenuText}
              />
            </MenuItemBox>
          </MenuLink>
          <MenuLink to="/earn">
            <MenuItemBox size={size}>
              <FormattedMessage
                id="menu.earn"
                defaultMessage="Earn Rewards"
                tagName={MenuText}
              />
            </MenuItemBox>
          </MenuLink>
          <MenuLink to="/activity">
            <MenuItemBox size={size}>
              <FormattedMessage
                id="menu.activity"
                defaultMessage="Activity"
                tagName={MenuText}
              />
            </MenuItemBox>
          </MenuLink>
          <MenuLink to="/requests">
            <MenuItemBox size={size} direction="row" align="center" gap="small">
              <FormattedMessage
                id="menu.requests"
                defaultMessage="Requests"
                tagName={MenuText}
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
              <FormattedMessage
                id="menu.help"
                defaultMessage="Help"
                tagName={MenuText}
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
                <FormattedMessage
                  id="menu.back"
                  defaultMessage="Back to GM"
                  tagName={MenuText}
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
