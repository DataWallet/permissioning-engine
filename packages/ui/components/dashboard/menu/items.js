import React from 'react';
import {func, string, arrayOf, bool, any} from 'prop-types';
import {Box} from 'grommet';
import MenuItem from './item';
import MenuButton from './button';

export default function MenuItems({
  size,
  onCloseMenu = null,
  items,
  onDisabledItemClick,
}) {
  return (
    <>
      {size === 'small' && <MenuButton onClick={onCloseMenu} isOpen />}
      <Box gap="small" height="100%">
        {items.map(item => (
          <MenuItem
            className={item.className}
            key={item.to}
            to={item.to}
            {...item}
            onDisabledItemClick={onDisabledItemClick}
          />
        ))}
      </Box>
    </>
  );
}

MenuItems.defaultProps = {
  onCloseMenu: () => {},
  items: [],
  onDisabledItemClick: () => {},
};
MenuItems.propTypes = {
  size: string.isRequired,
  onCloseMenu: func,
  items: arrayOf(MenuItem.propTypes),
  onDisabledItemClick: func,
  startTour: func.isRequired,
  showTour: bool.isRequired,
  company: any, // eslint-disable-line
};
