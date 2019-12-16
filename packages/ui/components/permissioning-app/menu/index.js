import React, {useState, useEffect} from 'react';
import {number, func, string} from 'prop-types';
import {Box, ResponsiveContext, Layer} from 'grommet';

import MenuButton from './button';
import MenuItems from './items';

let first = true;
export default function Menu({
  pendingRequests,
  useCaseCategories,
  onCloseApp,
  email,
}) {
  const [isOpen, setIsOpen] = useState(first);
  useEffect(() => {
    first = false;
  }, []);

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
                  pendingRequests={pendingRequests}
                  useCaseCategories={useCaseCategories}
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
            useCaseCategories={useCaseCategories}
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
  useCaseCategories: 0,
  email: null,
};

Menu.propTypes = {
  pendingRequests: number,
  useCaseCategories: number,
  onCloseApp: func.isRequired,
  email: string,
};
