import React from 'react';
import {Box, Image} from 'grommet';
import {string, shape} from 'prop-types';

const Logo = ({logo, ...props}) => (
  <Box
    background={logo.background}
    round
    width="240px"
    height="153px"
    align="center"
    justify="center"
    {...props}
  >
    <Image
      src={logo.image}
      alt="Company's logo"
      width="240px"
      height="153px"
      fit="cover"
      style={{borderRadius: '18px'}}
    />
  </Box>
);

Logo.propTypes = {
  logo: shape({
    background: string,
    image: string,
  }).isRequired,
};

export default Logo;
