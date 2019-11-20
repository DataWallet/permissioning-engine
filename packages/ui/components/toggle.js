import React from 'react';
import styled from 'styled-components';
import {transparentize} from 'polished';
import {bool, func, string} from 'prop-types';

function cursorStyle({readOnly, disabled}) {
  if (readOnly) {
    return 'not-allowed';
  }
  if (disabled) {
    return 'progress';
  }
  return 'pointer';
}

const CheckBoxLabel = styled.label.attrs(
  ({theme, readOnly, disabled, checked}) => ({
    style: {
      background: (() => {
        if (disabled) {
          if (!checked) return theme.global.colors['dark-4'];
          if (checked) return transparentize(0.5, theme.global.colors.primary);
        }
        if (checked) {
          return theme.global.colors.primary;
        }
        return theme.global.colors['dark-3'];
      })(),
      cursor: cursorStyle({readOnly, disabled}),
      opacity: readOnly ? 0.5 : 1,
    },
  }),
)`
  position: relative;
  top: 0;
  left: 0;
  width: 40px;
  height: 22px;
  border-radius: 11px;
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
const CheckBox = styled.input.attrs(({readOnly, disabled}) => ({
  style: {
    cursor: cursorStyle({readOnly, disabled}),
  },
}))`
  opacity: 0;
  z-index: 1;
  border-radius: 11px;
  width: 40px;
  height: 22px;
`;

export default function Toggle({
  checked,
  onChange,
  disabled,
  readOnly,
  testId,
}) {
  return (
    <CheckBoxLabel checked={checked} disabled={disabled} readOnly={readOnly}>
      <CheckBox
        type="checkbox"
        checked={checked}
        disabled={disabled}
        readOnly={readOnly}
        onChange={event => (readOnly ? null : onChange(event.target.checked))}
        data-test-id={testId}
      />
    </CheckBoxLabel>
  );
}

Toggle.defaultProps = {
  disabled: false,
  readOnly: false,
};

Toggle.propTypes = {
  checked: bool.isRequired,
  disabled: bool,
  onChange: func.isRequired,
  readOnly: bool,
  testId: string.isRequired,
};
