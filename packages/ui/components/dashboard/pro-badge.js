import React from 'react';
import {Box, Text} from 'grommet';
import {string} from 'prop-types';

export default function ProBadge({text}) {
  return (
    <Box
      background="primary"
      round="xsmall"
      height="18px"
      align="center"
      justify="center"
      pad={{horizontal: '4px'}}
      style={{minWidth: '26px'}}
    >
      <Text size="9px" color="white" weight={500}>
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
