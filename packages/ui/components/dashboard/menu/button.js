import React from 'react';
import {func, bool} from 'prop-types';
import styled from 'styled-components';
import {Close, Menu} from 'grommet-icons';
import {Button} from 'grommet';

const ButtonContainer = styled.div`
  position: absolute;
  top: 24px;
  left: 24px;
`;

export default function MenuButton({onClick, isOpen}) {
  return (
    <ButtonContainer>
      <Button label={isOpen ? <Close /> : <Menu />} onClick={onClick} plain />
    </ButtonContainer>
  );
}

MenuButton.propTypes = {
  onClick: func.isRequired,
  isOpen: bool.isRequired,
};
