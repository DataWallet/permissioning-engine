import React from 'react';
import {Box, Image} from 'grommet';
import {string, shape} from 'prop-types';

const Logo = ({logo, size, ...props}) => (
  <Box
    background={logo.background}
    round={size === 'small' ? '8px' : '18px'}
    overflow="hidden"
    align="center"
    justify="center"
    width={size === 'small' ? 'xsmall' : '240px'}
    height="auto"
    {...props}
  >
    <Image
      src={logo.image}
      alt="Company's logo"
      width="240px"
      height="153px"
      fit="cover"
      style={{width: '100%'}}
    />
  </Box>
);

Logo.propTypes = {
  size: string.isRequired,
  logo: shape({
    background: string,
    image: string,
  }).isRequired,
};

export default Logo;
