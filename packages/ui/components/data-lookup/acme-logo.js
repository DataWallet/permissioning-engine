import React from 'react';
import {Box} from 'grommet';

const AcmeLogo = props => (
  <Box
    width="240px"
    height="150px"
    flex={{shrink: 0}}
    background="url(https://cdn.datawallet.com/images/samba-logo.jpeg)"
    {...props}
  />
);

export default AcmeLogo;
