import React, {useState} from 'react';
import {withRouter} from 'react-router-dom';
import styled from 'styled-components';
import {Text, ResponsiveContext, Box} from 'grommet';
import {string, any} from 'prop-types';
import {PopoverMenu} from '../../popover-menu';
import FormattedText from '../../formatted-text';

const UserText = styled(Text)`
  overflow: hidden;
  text-overflow: ellipsis;
`;

// eslint-disable-next-line react/prop-types
const MenuItem = ({size, ...props}) => (
  <Box
    pad={{
      horizontal: '24px',
      vertical: '14px',
    }}
    {...props}
  />
);
const MenuItemBox = styled(MenuItem)`
  cursor: pointer;
  @media only screen and (min-width: 576px) {
    max-width: 240px;
  }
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

function ProfileButton({email, companyName, history: {push: redirect}}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <ResponsiveContext.Consumer>
      {size => (
        <PopoverMenu
          position="top-centered"
          closeMenu={() => setMenuOpen(false)}
          items={[
            {
              id: 'account-settings',
              label: (
                <FormattedText
                  id="menu.profile-button.account-settings"
                  defaultMessage="Account Settings"
                />
              ),
              onClick: () => redirect('/settings/account'),
            },
            {
              id: 'company-settings',
              label: (
                <FormattedText
                  id="menu.profile-button.company-settings"
                  defaultMessage="Company Settings"
                />
              ),
              onClick: () => redirect('/settings/company'),
            },
            {
              id: 'privacy-settings',
              label: (
                <FormattedText
                  id="menu.profile-button.privacy-settings"
                  defaultMessage="Privacy Settings"
                />
              ),
              onClick: () => redirect('/settings/privacy'),
            },
            {
              id: 'logout',
              label: (
                <FormattedText
                  id="menu.profile-button.logout"
                  defaultMessage="Log out"
                />
              ),
              onClick: () => redirect('/logout'),
            },
          ]}
          menuOpen={menuOpen}
          height={size === 'small' ? '84px' : '64px'}
          width={size === 'small' ? '100vw' : '240px'}
        >
          <MenuBoxInner background="light-1" onClick={() => setMenuOpen(true)}>
            <MenuItemBox size={size}>
              <Text size={size === 'small' ? 'large' : 'medium'} weight={500}>
                {companyName}
              </Text>
              <UserText color="dark-2">{email}</UserText>
            </MenuItemBox>
          </MenuBoxInner>
        </PopoverMenu>
      )}
    </ResponsiveContext.Consumer>
  );
}

ProfileButton.propTypes = {
  email: string.isRequired,
  companyName: string.isRequired,
  history: any, // eslint-disable-line
};

export default withRouter(ProfileButton);
