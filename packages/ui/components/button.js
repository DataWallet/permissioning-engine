import React from 'react';
import {Box, Button as GrommetButton} from 'grommet';
import * as PropTypes from 'prop-types';

const Button = ({
  children,
  color,
  label,
  onClick,
  size,
  width,
  border,
  ...buttonProps
}) => {
  let pad;
  let round = 'small';

  switch (size) {
    case 'small':
      pad = {
        horizontal: 'medium',
        vertical: 'small',
      };
      break;
    default:
    case 'medium':
      pad = {
        horizontal: 'large',
        vertical: 'medium',
      };
      break;
    case 'large':
      pad = {
        horizontal: 'xlarge',
        vertical: 'large',
      };
      round = 'medium';
      break;
  }

  return (
    <GrommetButton plain color="transparent" onClick={onClick} {...buttonProps}>
      <Box
        background={color}
        pad={pad}
        round={round}
        align="center"
        width={width}
        border={border}
      >
        {children || label}
      </Box>
    </GrommetButton>
  );
};

Button.defaultProps = {
  color: 'primary',
  label: null,
  onClick: () => {},
  size: 'medium',
  width: 'medium',
};

Button.propTypes = {
  color: PropTypes.string,
  label: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  onClick: PropTypes.func,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  width: PropTypes.oneOf(['small', 'medium', 'large']),
  ...GrommetButton.propTypes,
};

export default Button;
