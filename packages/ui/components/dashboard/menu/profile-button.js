import React from 'react';
import {withRouter} from 'react-router-dom';
import styled from 'styled-components';
import {Text, ResponsiveContext, Box} from 'grommet';
import {string, any} from 'prop-types';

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
  position: relative;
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
  return (
    <ResponsiveContext.Consumer>
      {size => (
        <MenuBoxInner
          background="light-1"
          margin={{top: 'medium'}}
          onClick={() => redirect('/settings/account')}
        >
          <MenuItemBox size={size}>
            <Text size={size === 'small' ? 'large' : 'medium'} weight={500}>
              {companyName}
            </Text>
            <UserText color="dark-2">{email}</UserText>
          </MenuItemBox>
        </MenuBoxInner>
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
