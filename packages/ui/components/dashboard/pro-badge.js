import React from 'react';
import {Box, Text} from 'grommet';

export default function ProBadge() {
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
        PRO
      </Text>
    </Box>
  );
}
