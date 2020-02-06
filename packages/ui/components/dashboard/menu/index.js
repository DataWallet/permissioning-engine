import React, {useState} from 'react';
import {string, array, instanceOf, func} from 'prop-types';
import {Box, ResponsiveContext, Layer} from 'grommet';

import MenuButton from './button';
import MenuItems from './items';

export default function Menu({
  email,
  companyName,
  items,
  disabledItems,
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
                  disabledItems={disabledItems}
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
            disabledItems={disabledItems}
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
  onDisabledItemClick: () => {},
  disabledItems: new Set(),
};

Menu.propTypes = {
  email: string,
  companyName: string,
  items: array, // eslint-disable-line react/forbid-prop-types
  disabledItems: instanceOf(Set),
  onDisabledItemClick: func,
};
