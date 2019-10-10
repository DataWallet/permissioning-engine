import React from 'react';
import {Box} from 'grommet';
import {string} from 'prop-types';

const Logo = ({url, ...props}) => (
  <Box
    width="240px"
    height="150px"
    flex={{shrink: 0}}
    background={`url(${url})`}
    {...props}
  />
);

Logo.propTypes = {
  url: string.isRequired,
};

export default Logo;
