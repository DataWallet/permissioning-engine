import React, {useState} from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {Box} from 'grommet';
import {More} from 'grommet-icons';
import Button from './button';

const Popover = styled(Box)`
  position: absolute;
  ${props =>
    props.position.includes('bottom')
      ? `margin-top: 2.5rem`
      : `margin-top: -8rem`};
  ${props =>
    props.position.includes('left')
      ? `margin-left: -4.7rem`
      : `margin-left: 10rem`};
`;

const Menu = styled(Box)`
  box-shadow: 0px 0px 10px #00000029;
  min-width: 124px;
  z-index: 100;
  border-radius: 10px;
`;

const MenuItem = styled(Box)`
  cursor: pointer;
  border-radius: 10px;
  &:hover {
    background-color: ${p => p.theme.global.colors['light-3']};
  }
  span {
    white-space: nowrap;
  }
`;

const Cover = styled(Box)`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;
export const PopoverMenu = ({
  items,
  menuOpen,
  closeMenu,
  position,
  children,
  height,
  width,
}) => {
  return (
    <Box height={height} width={width}>
      {children}
      <Popover position={position}>
        {menuOpen && <Cover plain onClick={() => closeMenu()} />}
        {menuOpen && (
          <Menu background="light-1">
            {items.map(({id, label, onClick, disabled}) => (
              <MenuItem key={id}>
                <Button
                  disabled={disabled}
                  onClick={
                    disabled
                      ? null
                      : () => {
                          closeMenu();
                          onClick();
                        }
                  }
                  align="start"
                  plain
                  label={label}
                />
              </MenuItem>
            ))}
          </Menu>
        )}
      </Popover>
    </Box>
  );
};
PopoverMenu.propTypes = {
  children: PropTypes.node.isRequired,
  menuOpen: PropTypes.bool.isRequired,
  closeMenu: PropTypes.func.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.node,
      onClick: PropTypes.func,
      disabled: PropTypes.bool,
    }),
  ).isRequired,
  position: PropTypes.oneOf([
    'top-right',
    'bottom-right',
    'bottom-left',
    'top-left',
  ]).isRequired,
  height: PropTypes.string.isRequired,
  width: PropTypes.string.isRequired,
};

function DefaultPopoverMenu({items}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <PopoverMenu
      closeMenu={() => setMenuOpen(false)}
      items={items}
      menuOpen={menuOpen}
      position="bottom-left"
      height="30px"
      width="51px"
    >
      <Button
        plain
        onClick={() => setMenuOpen(true)}
        pad="0"
        label={
          <Box
            direction="row"
            gap="xsmall"
            justify="center"
            align="center"
            background="light-5"
            width="52px"
            height="30px"
            round="small"
          >
            <More color="dark-2" />
          </Box>
        }
      />
    </PopoverMenu>
  );
}

DefaultPopoverMenu.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.node,
      onClick: PropTypes.func,
      disabled: PropTypes.bool,
    }),
  ).isRequired,
};

export default DefaultPopoverMenu;
