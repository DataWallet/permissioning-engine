import React, {useState} from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {Box} from 'grommet';
import Button from './button';
import FormattedText from './formatted-text';

const Circle = styled(Box)`
  width: 4px;
  height: 4px;
  border-radius: 100%;
  background: ${p => p.theme.global.colors['dark-2']};
`;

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
const PopoverMenu = ({onEditClick, onDeleteClick}) => {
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
            <Circle />
            <Circle />
            <Circle />
          </Box>
        }
      />
      <Popover>
        {menuOpen && <Cover plain onClick={() => setMenuOpen(false)} />}
        {menuOpen && (
          <Menu background="light-1">
            <MenuItem>
              <Button
                onClick={() => {
                  setMenuOpen(false);
                  onEditClick();
                }}
                align="start"
                plain
                label={
                  <FormattedText id="data-box.edit-btn" defaultMessage="Edit" />
                }
              />
            </MenuItem>
            <MenuItem>
              <Button
                onClick={() => {
                  setMenuOpen(false);
                  onDeleteClick();
                }}
                align="start"
                plain
                label={
                  <FormattedText
                    id="data-box.delete-btn"
                    defaultMessage="Delete"
                  />
                }
              />
            </MenuItem>
          </Menu>
        )}
      </Popover>
    </Box>
  );
};
PopoverMenu.propTypes = {
  onEditClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
};
export default PopoverMenu;
