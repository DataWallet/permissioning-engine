import React from 'react';
import {Box} from 'grommet';
import ChevyLogo from './chevy-logo';

const LogoBox = props => (
  <Box
    fill
    direction="row"
    pad={{left: 'xlarge', right: 'large'}}
    justify="around"
  >
    <ChevyLogo margin={{right: 'small'}} />
    <Box width="606px" {...props} />
  </Box>
);

export default LogoBox;
