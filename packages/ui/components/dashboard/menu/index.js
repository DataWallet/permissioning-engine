import React, {useState} from 'react';
import {string, array, func} from 'prop-types';
import {Box, ResponsiveContext, Layer} from 'grommet';

import MenuButton from './button';
import MenuItems from './items';

export default function Menu({
  email,
  companyName,
  items,
  profileItems,
  onDisabledItemClick,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ResponsiveContext.Consumer>
      {size =>
        size === 'small' ? (
          <Box
            style={{
              position: isOpen ? 'absolute' : 'initial',
            }}
          >
            <MenuButton onClick={() => setIsOpen(true)} isOpen={isOpen} />

            {isOpen && (
              <Layer
                onEsc={() => setIsOpen(false)}
                onClickOutside={() => setIsOpen(false)}
              >
                <MenuItems
                  size={size}
                  onCloseMenu={() => setIsOpen(false)}
                  email={email}
                  companyName={companyName}
                  items={items}
                  profileItems={profileItems}
                  onDisabledItemClick={onDisabledItemClick}
                />
              </Layer>
            )}
          </Box>
        ) : (
          <MenuItems
            size={size}
            email={email}
            companyName={companyName}
            items={items}
            profileItems={profileItems}
            onDisabledItemClick={onDisabledItemClick}
          />
        )
      }
    </ResponsiveContext.Consumer>
  );
}
Menu.defaultProps = {
  email: '',
  companyName: '',
  items: [],
  profileItems: [],
  onDisabledItemClick: () => {},
};

Menu.propTypes = {
  email: string,
  companyName: string,
  items: array, // eslint-disable-line react/forbid-prop-types
  profileItems: array, // eslint-disable-line react/forbid-prop-types
  onDisabledItemClick: func,
};
