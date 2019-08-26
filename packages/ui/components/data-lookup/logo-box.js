import React from 'react';
import {Box, ResponsiveContext} from 'grommet';
import ChevyLogo from './chevy-logo';

const LogoBox = props => (
  <ResponsiveContext.Consumer>
    {size => (
      <Box
        fill
        direction={size === 'small' ? 'column' : 'row'}
        pad={size === 'small' ? 'large' : {left: 'xlarge', right: 'large'}}
        align={size === 'small' ? 'center' : 'start'}
        justify="around"
        style={{maxWidth: 1200}}
      >
        <ChevyLogo
          margin={size === 'small' ? {bottom: 'large'} : {right: 'small'}}
        />
        <Box width={size === 'small' ? '100%' : '606px'} {...props} />
      </Box>
    )}
  </ResponsiveContext.Consumer>
);

export default LogoBox;
