import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import {Box, ResponsiveContext, ThemeContext} from 'grommet';
import Logo from './logo';

const LogoBox = ({companyUrl, ...props}) => {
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
          <a href={companyUrl} target="_blank" rel="noopener noreferrer">
            <Logo
              margin={size === 'small' ? {bottom: 'large'} : {right: 'small'}}
              round="18px"
              logo={brandSettings && brandSettings.logo}
            />
          </a>
          <Box width={size === 'small' ? '100%' : '606px'} {...props} />
        </Box>
      )}
    </ResponsiveContext.Consumer>
  );
};

LogoBox.defaultProps = {
  companyUrl: null,
};
LogoBox.propTypes = {
  companyUrl: PropTypes.string,
};

export default LogoBox;
