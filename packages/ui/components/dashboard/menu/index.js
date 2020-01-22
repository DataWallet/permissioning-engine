import React, {useState} from 'react';
import {string} from 'prop-types';
import {Box, ResponsiveContext, Layer} from 'grommet';

import MenuButton from './button';
import MenuItems from './items';

export default function Menu({email, companyName}) {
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
                />
              </Layer>
            )}
          </Box>
        ) : (
          <MenuItems size={size} email={email} companyName={companyName} />
        )
      }
    </ResponsiveContext.Consumer>
  );
}
Menu.defaultProps = {
  email: '',
  companyName: '',
};

Menu.propTypes = {
  email: string,
  companyName: string,
};
