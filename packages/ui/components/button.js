import React from 'react';
import {Box, Button as GrommetButton} from 'grommet';
import styled from 'styled-components';
import {darken} from 'polished';
import * as PropTypes from 'prop-types';

const Btn = styled(GrommetButton)`
  height: 100%;
  cursor: inherit;
`;
const BtnContainer = styled(Box)`
  text-align: center;
  cursor: ${props => (!props.disabled ? 'pointer' : 'default')};
  opacity: ${props => (props.disabled ? 0.65 : 1)};
  > div {
    padding: ${props => (props.outline ? '1px' : 0)};
  }
  &:hover {
    border-width: ${props => (props.outline ? '2px' : 0)};
    > div {
      padding: 0px;
    }
    background-color: ${props =>
      !props.disabled &&
      darken(
        0.1,
        props.background !== 'transparent'
          ? props.theme.global.colors[props.background]
          : 'transparent',
      )};
    transition: background-color ease 0.3s 0s;
    border-color: ${props =>
      !props.disabled &&
      darken(0.1, props.theme.global.colors[props.border.color])};
    span {
      color: ${props =>
        !props.disabled &&
        props.background === 'transparent' &&
        darken(0.1, props.theme.global.colors[props.border.color])};
    }
  }
`;

const Button = ({
  label,
  onClick,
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

  return (
    <BtnContainer
      background={backgroundColor}
      outline={outline}
      border={{
        color: primary ? 'primary' : 'dark-2',
        style: outline ? 'solid' : 'hidden',
      }}
      round="small"
      height="3.5em"
      pad={{horizontal: 'medium'}}
      justify="center"
      align="center"
      data-test-id={testId}
      onClick={disabled ? null : onClick}
      disabled={disabled}
      data-test-id={testId}
      onClick={disabled ? null : onClick}
      {...props}
    >
      <Btn plain label={label} icon={icon} reverse={reverseIcon} />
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
  ...GrommetButton.propTypes,
};

export default Button;
