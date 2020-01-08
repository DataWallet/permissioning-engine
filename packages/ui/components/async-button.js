import React, {useContext} from 'react';
import {bool, string} from 'prop-types';
import {Box, ThemeContext} from 'grommet';
import Button from './button';

const Spinner = ({color}) => {
  const {
    global: {colors},
  } = useContext(ThemeContext);
  return (
    <Box align="center" justify="center">
      <svg
        version="1.1"
        viewBox="0 0 32 32"
        width="24px"
        height="24px"
        fill={colors[color] || color}
      >
        <path
          opacity=".25"
          d="M16 0 A16 16 0 0 0 16 32 A16 16 0 0 0 16 0 M16 4 A12 12 0 0 1 16 28 A12 12 0 0 1 16 4"
        />
        <path d="M16 0 A16 16 0 0 1 32 16 L28 16 A12 12 0 0 0 16 4z">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 16 16"
            to="360 16 16"
            dur="0.8s"
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </Box>
  );
};

Spinner.propTypes = {
  color: string.isRequired,
};

export default function AsyncButton({pending, label, color, ...props}) {
  const {disabled} = props;

  return (
    <Button
      {...props}
      disabled={pending || disabled}
      label={
        pending ? (
          <Box
            direction="row"
            gap="medium"
            align="center"
            justify="between"
            pad={{horizontal: 'large'}}
          >
            <Spinner color={color} />
            {label}
          </Box>
        ) : (
          label
        )
      }
    />
  );
}

AsyncButton.propTypes = {
  pending: bool.isRequired,
  color: string.isRequired,
  ...Button.propTypes,
};
