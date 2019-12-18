import React, {useContext} from 'react';
import {Box, ResponsiveContext, ThemeContext} from 'grommet';
import Logo from './logo';

const LogoBox = props => {
  const {global: globalTheme} = useContext(ThemeContext);
  const {brandSettings} = globalTheme;
  return (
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
          <Logo
            margin={size === 'small' ? {bottom: 'large'} : {right: 'small'}}
            round="18px"
            logo={brandSettings && brandSettings.logo}
          />
          <Box width={size === 'small' ? '100%' : '606px'} {...props} />
        </Box>
      )}
    </ResponsiveContext.Consumer>
  );
};

export default LogoBox;
