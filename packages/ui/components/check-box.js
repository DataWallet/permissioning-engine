import React, {useState} from 'react';
import styled from 'styled-components';
import {bool, func, string} from 'prop-types';
import Checked from '../svg/checked.svg';
import UnChecked from '../svg/unchecked.svg';

function cursorStyle({readOnly, disabled}) {
  if (readOnly) {
    return 'not-allowed';
  }
  if (disabled) {
    return 'progress';
  }
  return 'pointer';
}

const CheckBoxLabel = styled.label.attrs(({readOnly, disabled}) => ({
  style: {
    cursor: cursorStyle({readOnly, disabled}),
    opacity: readOnly ? 0.5 : 1,
  },
}))`
  position: relative;
  top: 0;
  left: 0;
  svg {
    width: 50px;
    height: 50px;
  }
`;
const StyledCheckBox = styled.input.attrs(({readOnly, disabled}) => ({
  style: {
    cursor: cursorStyle({readOnly, disabled}),
  },
}))`
  opacity: 0;
  z-index: 1;
  border-radius: 11px;
  width: 40px;
  height: 40px;
`;

export default function CheckBox({
  checked,
  color,
  onChange,
  disabled,
  readOnly,
}) {
  const [firstRun, setFirstRun] = useState(true);
  const handleChange = (...args) => {
    setFirstRun(false);
    onChange(...args);
  };

  return (
    <CheckBoxLabel checked={checked} disabled={disabled} readOnly={readOnly}>
      <StyledCheckBox
        type="checkbox"
        disabled={disabled}
        readOnly={readOnly}
        onChange={handleChange}
      />
      {checked && (
        <Checked
          color={color}
          className={firstRun ? 'checked_svg__preventAnimation' : ''}
        />
      )}
      {!checked && (
        <UnChecked
          color={color}
          className={firstRun ? 'unchecked_svg__preventAnimation' : ''}
        />
      )}
    </CheckBoxLabel>
  );
}

CheckBox.defaultProps = {
  disabled: false,
  readOnly: false,
};

CheckBox.propTypes = {
  checked: bool.isRequired,
  disabled: bool,
  onChange: func.isRequired,
  readOnly: bool,
  color: string.isRequired,
};
