import React, {useState} from 'react';
import {withRouter} from 'react-router-dom';
import styled from 'styled-components';
import {Text, ResponsiveContext, Box} from 'grommet';
import {string, any, func, arrayOf, shape, oneOf, bool} from 'prop-types';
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

const DisabledMenuItem = styled.div`
  opacity: 0.3;
`;

function ProfileButton({
  email,
  companyName,
  history: {push: redirect},
  items,
  onDisabledItemClick,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <ResponsiveContext.Consumer>
      {size => (
        <PopoverMenu
          position="top-centered"
          closeMenu={() => setMenuOpen(false)}
          items={items.map(({textId, textDefault, to, disabled}) => {
            if (disabled) {
              return {
                id: textId,
                label: (
                  <DisabledMenuItem>
                    <FormattedText id={textId} defaultMessage={textDefault} />
                  </DisabledMenuItem>
                ),
                onClick: () => onDisabledItemClick(),
              };
            }

            return {
              id: textId,
              label: <FormattedText id={textId} defaultMessage={textDefault} />,
              onClick: () => redirect(to),
            };
          })}
          menuOpen={menuOpen}
          width={size === 'small' ? '100%' : '100%'}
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

ProfileButton.defaultProps = {
  items: [],
  onDisabledItemClick: () => {},
};

ProfileButton.propTypes = {
  email: string.isRequired,
  companyName: string.isRequired,
  history: any, // eslint-disable-line
  items: arrayOf(
    shape({
      textDefault: string,
      textId: string,
      to: string,
      disabled: oneOf(bool, undefined),
    }),
  ),
  onDisabledItemClick: func,
};

export default withRouter(ProfileButton);
