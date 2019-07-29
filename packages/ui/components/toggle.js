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
  background: ${props => {
    if (props.disabled) {
      return props.theme.global.colors['dark-4'];
    }
    if (props.checked) {
      return props.theme.global.colors.primary;
    }
    return props.theme.global.colors['dark-3'];
  }};
  cursor: pointer;
  &::after {
    position: absolute;
    top: 0;
    content: '';
    display: block;
    border-radius: 50%;
    width: 16px;
    height: 16px;
    background: ${props => props.theme.global.colors['light-1']};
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

export default function Toggle({checked, onChange, disabled}) {
  return (
    <CheckBoxLabel checked={checked} disabled={disabled}>
      <CheckBox
        type="checkbox"
        checked={checked}
        disabled={disabled}
        readOnly={!onChange}
        onChange={event => (onChange ? onChange(event.target.checked) : null)}
      />
    </CheckBoxLabel>
  );
}

Toggle.defaultProps = {
  disabled: false,
  onChange: null,
};

Toggle.propTypes = {
  checked: bool.isRequired,
  disabled: bool,
  onChange: func,
};
