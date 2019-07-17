import React from 'react';
import styled from 'styled-components';
import {bool, func} from 'prop-types';

const CheckBoxLabel = styled.label`
  position: relative;
  top: 0;
  left: 0;
  width: 40px;
  height: 22px;
  border-radius: 11px;
  background: ${props => (props.checked ? '#0089F5' : '#bebebe ')};
  cursor: pointer;
  &::after {
    position: absolute;
    top: 0;
    content: '';
    display: block;
    border-radius: 50%;
    width: 16px;
    height: 16px;
    background: #ffffff;
    box-shadow: 1px 1px 1px 1px rgba(0, 0, 0, 0.2);
    transition: 0.2s;
    margin: 3px;
    margin-left: ${props => (props.checked ? '20px' : '3px')};
  }
`;
const CheckBox = styled.input`
  cursor: pointer;
  opacity: 0;
  z-index: 1;
  border-radius: 11px;
  width: 40px;
  height: 22px;
`;

export default function Toggle({checked, onChange}) {
  return (
    <CheckBoxLabel checked={checked}>
      <CheckBox
        type="checkbox"
        checked={checked}
        onChange={event => onChange(event.target.checked)}
      />
    </CheckBoxLabel>
  );
}

Toggle.propTypes = {
  checked: bool.isRequired,
  onChange: func.isRequired,
};
