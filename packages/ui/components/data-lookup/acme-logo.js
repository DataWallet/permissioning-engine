import React from 'react';
import {Box} from 'grommet';

const AcmeLogo = props => (
  <Box
    width="240px"
    height="150px"
    flex={{shrink: 0}}
    background="url(https://s3.eu-central-1.amazonaws.com/test.pnyks.com/420fef79-1d0f-429c-83d2-92e9550c9032)"
    {...props}
  />
);

export default AcmeLogo;
