import React from 'react';
import {Box} from 'grommet';

import ChevyLogoImage from '../../images/chevrolet-logo.png';

const ChevyLogo = props => (
  <Box
    width="240px"
    height="150px"
    flex={{shrink: 0}}
    background={`url(${ChevyLogoImage})`}
    {...props}
  />
);

export default ChevyLogo;
