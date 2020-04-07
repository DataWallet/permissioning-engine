import React from 'react';
import {withRouter} from 'react-router-dom';
import styled from 'styled-components';
import {Text, ResponsiveContext, Box} from 'grommet';
import {string, any} from 'prop-types';

// eslint-disable-next-line react/prop-types
const MenuItem = ({size, ...props}) => <Box {...props} />;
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

function ProfileButton({companyName, history: {push: redirect}}) {
  return (
    <ResponsiveContext.Consumer>
      {size => (
        <MenuBoxInner onClick={() => redirect('/settings/account')}>
          <MenuItemBox size={size}>
            <Text size={size === 'small' ? 'large' : 'medium'} weight={500}>
              {companyName}
            </Text>
          </MenuItemBox>
        </MenuBoxInner>
      )}
    </ResponsiveContext.Consumer>
  );
}

ProfileButton.propTypes = {
  companyName: string.isRequired,
  history: any, // eslint-disable-line
};

export default withRouter(ProfileButton);
