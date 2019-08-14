import React from 'react';
import {Box} from 'grommet';

import ChevyLogoImage from '../../images/chevrolet-logo.png';

const ChevyLogo = () => (
  <Box
    width="240px"
    height="150px"
    flex={{shrink: 0}}
    background={`url(${ChevyLogoImage})`}
  />
);

export default ChevyLogo;
