import React from 'react';
import {Box} from 'grommet';

import AcmeLogoImage from '../../images/acme-logo.png';

const AcmeLogo = props => (
  <Box
    width="240px"
    height="150px"
    flex={{shrink: 0}}
    background={`url(${AcmeLogoImage})`}
    {...props}
  />
);

export default AcmeLogo;
