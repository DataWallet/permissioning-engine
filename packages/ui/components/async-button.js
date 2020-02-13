import React from 'react';
import {bool, string} from 'prop-types';
import {Box} from 'grommet';
import Button from './button';
import Spinner from './spinner';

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
