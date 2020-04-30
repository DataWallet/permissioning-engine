import React, {useState, useRef, useEffect} from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {Box} from 'grommet';
import {More} from 'grommet-icons';
import Button from './button';

const Popover = styled(Box)`
  position: absolute;
  max-width: fit-content;
  ${props =>
    props.position.includes('bottom')
      ? `top: calc(100% + 4px)`
      : `bottom: calc(100% + 4px)`};
  ${props => (props.position.includes('left') ? `left: 100%` : '')};
  ${props => (props.position.includes('right') ? `right: 100%` : '')};
  ${props =>
    props.position.includes('centered')
      ? `
        left: 50%;
        transform: translateX(-50%);
      `
      : ''};
`;

const Menu = styled(Box)`
  box-shadow: 0px 0px 10px #00000029;
  min-width: 124px;
  z-index: 100;
  border-radius: 10px;
  ${props =>
    props.visibleItems
      ? `
      height: calc(${props.visibleItems} * 48px);
      overflow: scroll;
  `
      : ''}
`;

const MenuItem = styled(Box)`
  cursor: pointer;
  border-radius: 10px;
  flex-shrink: 0;
  width: 100%;
  &:hover {
    background-color: ${p => p.theme.global.colors['light-3']};
  }
  button > div {
    width: 100%;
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
  visibleItems,
  height,
  width,
  align,
}) => {
  const menuRef = useRef();

  useEffect(() => {
    if (menuOpen && menuRef.current) {
      const {x, y, width: menuWidth} = menuRef.current.getBoundingClientRect();
      menuRef.current.style.top = `${y}px`;
      menuRef.current.style.left = `${Math.min(
        window.innerWidth - menuWidth - 8, // 8px padding
        x,
      )}px`;
      menuRef.current.style.position = 'fixed';
      menuRef.current.style.transform = 'none';
      menuRef.current.style['-ms-transform'] = 'none';
      menuRef.current.style['-webkit-transform'] = 'none';
      menuRef.current.style['z-index'] = '100';
    } else if (menuRef.current) {
      menuRef.current.style = '';
    }
  }, [menuOpen]);

  return (
    <>
      {menuOpen && <Cover plain onClick={() => closeMenu()} />}
      <Box style={{position: menuOpen ? 'relative' : null}}>
        {children}
        <Popover position={position} ref={menuRef}>
          {menuOpen && (
            <Menu
              background="white"
              visibleItems={visibleItems}
              height={height}
              width={width}
              align={align}
            >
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
    </>
  );
};
PopoverMenu.defaultProps = {
  visibleItems: null,
  height: null,
  width: null,
  align: 'center',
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
    'bottom-centered',
    'top-centered',
  ]).isRequired,
  height: PropTypes.string,
  width: PropTypes.string,
  visibleItems: PropTypes.number,
  align: Box.propTypes.align,
};

function DefaultPopoverMenu({items}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <PopoverMenu
      closeMenu={() => setMenuOpen(false)}
      items={items}
      menuOpen={menuOpen}
      position="bottom-centered"
    >
      <Button
        plain
        onClick={() => setMenuOpen(b => !b)}
        pad="0"
        height="30px"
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
