import React from 'react';
import {Box, ResponsiveContext} from 'grommet';
import AcmeLogo from './acme-logo';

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
        <AcmeLogo
          margin={size === 'small' ? {bottom: 'large'} : {right: 'small'}}
          round="18px"
        />
        <Box width={size === 'small' ? '100%' : '606px'} {...props} />
      </Box>
    )}
  </ResponsiveContext.Consumer>
);

export default LogoBox;
