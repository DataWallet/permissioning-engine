import React from 'react';
import {Box, Button as GrommetButton} from 'grommet';
import styled, {css} from 'styled-components';
import {darken} from 'polished';
import * as PropTypes from 'prop-types';

const darkenWithFallback = (factor, props, color) => {
  if (!color) {
    throw new Error('Missing color');
  }
  if (color && props.theme.global.colors[color]) {
    return darken(factor, props.theme.global.colors[color]);
  }
  return darken(factor, color);
};

const Btn = styled(GrommetButton)`
  height: 100%;
  cursor: inherit;
  border: none;
  outline: 0;
  box-shadow: none;
`;
const hoverFragment = css`
  border-color: ${props => darkenWithFallback(0.1, props, props.border.color)};

  &:hover {
    border-width: ${props => (props.outline ? '2px' : 0)};
    > :first-child {
      padding: 0px;
    }
    background-color: ${props =>
      !props.disabled &&
      darkenWithFallback(
        0.1,
        props,
        props.background !== 'transparent' ? props.background : 'transparent',
      )};
    transition: background-color ease 0.3s 0s;
    border-color: ${props =>
      !props.disabled && darkenWithFallback(0.1, props, props.border.color)};
    span {
      color: ${props =>
        !props.disabled &&
        props.background === 'transparent' &&
        darkenWithFallback(0.1, props, props.border.color)};
    }
  }
`;
const BtnContainer = styled(Box)`
  text-align: center;
  cursor: ${props => (!props.disabled ? 'pointer' : 'default')};
  opacity: ${props => (props.disabled ? 0.65 : 1)};
  &:focus {
    outline: -webkit-focus-ring-color auto 5px;
  }

  > :first-child {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: ${props => (props.outline ? '1px' : 0)};
  }
  ${props => (props.disabled ? '' : hoverFragment)}
  border: none;
`;

const Button = ({
  label,
  onClick,
  href,
  target,
  disabled,
  primary,
  outline,
  plain,
  icon,
  reverseIcon,
  testId,
  ...props
}) => {
  let backgroundColor = primary ? 'primary' : 'light-2';
  if (plain || outline) {
    backgroundColor = 'transparent';
  }

  let borderColor;
  if (primary) {
    borderColor = 'primary';
    // eslint-disable-next-line react/destructuring-assignment
  } else if (outline && props.color) {
    borderColor = props.color;
  } else {
    borderColor = 'dark-2';
  }

  return (
    <BtnContainer
      background={backgroundColor}
      outline={outline}
      border={{
        color: borderColor,
        style: outline ? 'solid' : 'hidden',
        size: '1px',
      }}
      round="small"
      height="3.5em"
      pad={{horizontal: 'medium'}}
      justify="center"
      align="center"
      data-test-id={testId}
      onClick={disabled ? null : onClick}
      disabled={disabled}
      tabIndex={disabled ? '-1' : 0}
      focusIndicator={false}
      {...props}
    >
      <Btn
        disabled={disabled}
        plain
        label={label}
        icon={icon}
        reverse={reverseIcon}
        href={href}
        target={target}
        rel={href && target === '_blank' ? 'noopener noreferrer' : null}
        fill
      />
    </BtnContainer>
  );
};

Button.defaultProps = {
  label: null,
  onClick: () => {},
  primary: false,
  outline: false,
  plain: false,
  disabled: false,
  icon: null,
  href: null,
  target: null,
};

Button.propTypes = {
  label: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  disabled: PropTypes.bool,
  outline: PropTypes.bool,
  primary: PropTypes.bool,
  plain: PropTypes.bool,
  icon: PropTypes.node,
  onClick: PropTypes.func,
  testId: PropTypes.string.isRequired,
  href: PropTypes.string,
  target: PropTypes.string,
  ...GrommetButton.propTypes,
};

export default Button;
