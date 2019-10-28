import React from 'react';
import {func, bool} from 'prop-types';
import styled from 'styled-components';
import {Close, Menu} from 'grommet-icons';
import {Button} from 'grommet';

const ButtonContainer = styled.div`
  position: absolute;
  top: ${({isOpen}) => (isOpen ? '18px' : 0)};
  left: ${({isOpen}) => (isOpen ? '9px' : 0)};
`;

export default function MenuButton({onClick, isOpen}) {
  return (
    <ButtonContainer isOpen={isOpen}>
      <Button label={isOpen ? <Close /> : <Menu />} onClick={onClick} plain />
    </ButtonContainer>
  );
}

MenuButton.propTypes = {
  onClick: func.isRequired,
  isOpen: bool.isRequired,
};
