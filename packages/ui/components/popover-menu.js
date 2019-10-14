import React, {useState} from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {Box} from 'grommet';
import {More} from 'grommet-icons';
import Button from './button';

const Popover = styled(Box)`
  position: absolute;
  margin-top: 3.5rem;
  margin-left: -4.7rem;
`;

const Menu = styled(Box)`
  box-shadow: 0px 0px 10px #00000029;
  width: 124px;
  height: 96px;
  z-index: 100;
  border-radius: 10px;
`;

const MenuItem = styled(Box)`
  cursor: pointer;
  border-radius: 10px
  &:hover {
    background-color: ${p => p.theme.global.colors['light-3']};
  }
`;

const Cover = styled(Box)`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;
const PopoverMenu = ({items}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <Box height="30px" width="51px">
      <Button
        plain
        onClick={() => setMenuOpen(true)}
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
      <Popover>
        {menuOpen && <Cover plain onClick={() => setMenuOpen(false)} />}
        {menuOpen && (
          <Menu background="light-1">
            {items.map(({id, label, callback, disabled}) => (
              <MenuItem key={id}>
                <Button
                  disabled={disabled}
                  onClick={
                    disabled
                      ? null
                      : () => {
                          setMenuOpen(false);
                          callback();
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
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.node,
      callback: PropTypes.func,
      disabled: PropTypes.bool,
    }),
  ).isRequired,
};
export default PopoverMenu;
