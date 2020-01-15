import React from 'react';
import {bool, func, string} from 'prop-types';
import styled from 'styled-components';
import {RadialSelected, Radial} from 'grommet-icons';

function cursorStyle({readOnly, disabled}) {
  if (readOnly) {
    return 'not-allowed';
  }
  if (disabled) {
    return 'progress';
  }
  return 'pointer';
}

function pickColor(hovered) {
  return props => {
    if (props.checked || hovered) {
      const defaultColor = props.theme.global.colors.primary;
      if (props.color && props.theme.global.colors[props.color]) {
        return props.theme.global.colors[props.color];
      }
      return defaultColor;
    }
    return props.theme.global.colors['dark-3'];
  };
}

const RadioButtonLabel = styled.label.attrs(({readOnly, disabled}) => ({
  style: {
    cursor: cursorStyle({readOnly, disabled}),
    opacity: readOnly ? 0.5 : 1,
  },
}))`
  position: relative;
  width: ${p => p.size};
  height: ${p => p.size};
  flex-shrink: 0;

  svg {
    color: ${pickColor(false)};
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    stroke: currentColor;
  }
`;

const StyledRadioButton = styled.input.attrs(({readOnly, disabled}) => ({
  style: {
    cursor: cursorStyle({readOnly, disabled}),
  },
}))`
  opacity: 0;
  z-index: 1;
  border-radius: 11px;
  width: 100%;
  height: 100%;
`;

export default function RadioButton({
  checked,
  color,
  onChange,
  disabled,
  readOnly,
  size,
}) {
  return (
    <RadioButtonLabel
      checked={checked}
      disabled={disabled}
      readOnly={readOnly}
      size={size}
      color={color}
    >
      <StyledRadioButton
        type="RadioButton"
        disabled={disabled}
        readOnly={readOnly}
        onChange={readOnly || disabled ? null : onChange}
      />
      {checked && <RadialSelected />}
      {!checked && <Radial />}
    </RadioButtonLabel>
  );
}

RadioButton.defaultProps = {
  disabled: false,
  readOnly: false,
  size: '50px',
};

RadioButton.propTypes = {
  checked: bool.isRequired,
  disabled: bool,
  onChange: func.isRequired,
  readOnly: bool,
  color: string.isRequired,
  size: string,
};
