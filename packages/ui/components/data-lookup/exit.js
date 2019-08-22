import React from 'react';
import {Box, Text} from 'grommet';
import {Close} from 'grommet-icons';

const Exit = () => (
  <Box
    direction="row"
    alignSelf="end"
    align="center"
    style={{position: 'fixed', top: 24, right: 24}}
  >
    <Text color="white" margin={{right: 'medium'}}>
      Back to Chevrolet.com
    </Text>
    <a href="https://www.chevrolet.com" style={{textDecoration: 'none'}}>
      <Box background="white" round="50%" pad="small">
        <Close color="black" />
      </Box>
    </a>
  </Box>
);

export default Exit;
