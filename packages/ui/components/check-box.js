import React, {useState, useContext} from 'react';
import styled, {keyframes, css} from 'styled-components';
import {ThemeContext} from 'grommet';
import {getContrast} from 'polished';
import {bool, func, string} from 'prop-types';
import CheckedSVG from '../svg/checked.svg';
import UnCheckedSVG from '../svg/unchecked.svg';

const Ripple = keyframes`
  0% {
    transform: scale(.1);
    fill: currentColor;
  }
  100% {
    transform: scale(1);
    fill: currentColor;
  }
`;

const Check = keyframes`
  0% {
    stroke-dashoffset: 45
  }
  100% {
    stroke-dashoffset: 90;
  }
`;

const Checked = styled(CheckedSVG)`
  ${props =>
    props.playAnimation
      ? css`
          circle {
            animation: ${Ripple} 0.15s ease-in-out;
            transform-origin: center center;
          }
          path {
            stroke-dashoffset: 45;
            animation: ${Check} 0.3s ease-in-out forwards;
            animation-delay: 0.16s;
          }
        `
      : ''}
`;

const UnChecked = styled(UnCheckedSVG)`
  ${props =>
    props.playAnimation
      ? css`
          circle:first-child {
            animation: ${Ripple} 0.3s ease-in-out reverse;
            transform-origin: center center;
          }
        `
      : ''}
`;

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
  width: ${p => p.size};
  height: ${p => p.size};
  flex-shrink: 0;

  svg {
    color: ${props =>
      props.theme.global.colors[props.color || 'primary'] ||
      props.theme.global.colors.primary};
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;

    path {
      stroke: ${props => props.checkColor};
    }
  }

  input:focus + svg circle {
    stroke: ${props =>
      props.theme.global.colors[props.color || 'primary'] ||
      props.theme.global.colors.primary};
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
  width: 100%;
  height: 100%;
`;

export default function CheckBox({
  checked,
  color,
  onChange,
  disabled,
  readOnly,
  size,
}) {
  const {global: globalTheme} = useContext(ThemeContext);
  const contrastLight = getContrast(
    globalTheme.colors[color || 'primary'] || globalTheme.colors.primary,
    globalTheme.colors['light-2'],
  );
  const contrastDark = getContrast(
    globalTheme.colors[color || 'primary'] || globalTheme.colors.primary,
    globalTheme.colors['dark-2'],
  );
  const [firstRun, setFirstRun] = useState(true);
  const handleChange = (...args) => {
    setFirstRun(false);
    onChange(...args);
  };

  return (
    <CheckBoxLabel
      checked={checked}
      disabled={disabled}
      readOnly={readOnly}
      size={size}
      color={color}
      checkColor={
        contrastDark > contrastLight
          ? globalTheme.colors['dark-2']
          : globalTheme.colors['light-2']
      }
    >
      <StyledCheckBox
        type="checkbox"
        disabled={disabled}
        readOnly={readOnly}
        onChange={readOnly || disabled ? null : handleChange}
      />
      {checked && <Checked playAnimation={!firstRun} />}
      {!checked && <UnChecked playAnimation={!firstRun} />}
    </CheckBoxLabel>
  );
}

CheckBox.defaultProps = {
  disabled: false,
  readOnly: false,
  size: '50px',
};

CheckBox.propTypes = {
  checked: bool.isRequired,
  disabled: bool,
  onChange: func.isRequired,
  readOnly: bool,
  color: string.isRequired,
  size: string,
};
