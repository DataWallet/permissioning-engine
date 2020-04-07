import React from 'react';
import {Box, Text} from 'grommet';
import {string} from 'prop-types';

export default function ProBadge({text}) {
  return (
    <Box
      background="primary"
      round="xsmall"
      width="26px"
      height="18px"
      align="center"
      justify="center"
    >
      <Text size="9px" color="light-1" weight={500}>
        {text}
      </Text>
    </Box>
  );
}

ProBadge.defaultProps = {
  text: 'PRO',
};

ProBadge.propTypes = {
  text: string,
};
