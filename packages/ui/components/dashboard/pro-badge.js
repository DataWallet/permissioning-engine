import React from 'react';
import {Box, Text} from 'grommet';
import {string} from 'prop-types';

export default function ProBadge({text}) {
  return (
    <Box
      background="primary"
      round="xsmall"
      pad={{horizontal: '4px', vertical: '2px'}}
    >
      <Text
        size="8px"
        color="light-1"
        weight="bold"
        style={{lineHeight: '8px'}}
      >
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
