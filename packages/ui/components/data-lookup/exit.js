import React from 'react';
import {Box, Text} from 'grommet';
import {Close} from 'grommet-icons';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';

let exitLink;
if (window.location !== window.parent.location) {
  // The page is in an iframe
  exitLink = DUMMY_COMPANY_URL;
} else {
  // The page is not in an iframe
  exitLink = `${DUMMY_COMPANY_URL}/no-account`;
}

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
    <a href={exitLink} style={{textDecoration: 'none'}}>
      <Box background="white" round="50%" pad="small">
        <Close color="black" />
      </Box>
    </a>
  </Box>
);

export default Exit;
