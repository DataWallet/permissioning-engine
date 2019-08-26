import React, {useState} from 'react';
import {number, func, string} from 'prop-types';
import {Box, ResponsiveContext, Layer} from 'grommet';

import MenuButton from './button';
import MenuItems from './items';

export default function Menu({pendingRequests, onCloseApp, email}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <ResponsiveContext.Consumer>
      {size =>
        size === 'small' ? (
          <Box
            style={{
              position: 'absolute',
            }}
          >
            <MenuButton onClick={() => setIsOpen(true)} isOpen={isOpen} />

            {isOpen && (
              <Layer
                onEsc={() => setIsOpen(false)}
                onClickOutside={() => setIsOpen(false)}
              >
                <MenuItems
                  pendingRequests={2}
                  size={size}
                  onCloseMenu={() => setIsOpen(false)}
                  onCloseApp={onCloseApp}
                />
              </Layer>
            )}
          </Box>
        ) : (
          <MenuItems
            pendingRequests={pendingRequests}
            size={size}
            onCloseApp={onCloseApp}
            email={email}
          />
        )
      }
    </ResponsiveContext.Consumer>
  );
}

Menu.defaultProps = {
  pendingRequests: 0,
};

Menu.propTypes = {
  pendingRequests: number,
  onCloseApp: func.isRequired,
  email: string.isRequired,
};
