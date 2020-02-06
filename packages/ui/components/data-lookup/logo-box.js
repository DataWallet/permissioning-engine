import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import {Box, ResponsiveContext, ThemeContext} from 'grommet';
import styled from 'styled-components';
import Logo from './logo';
import ExternalLink from '../external-link';

const LogoContainer = styled.div`
  position: sticky;
  top: 18px;

  @media (min-width: 577px) {
    position: initial;
    top: initial;
  }
`;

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
          align={size === 'small' ? 'stretch' : 'start'}
          justify="around"
          style={{maxWidth: 1200}}
        >
          <LogoContainer>
            <ExternalLink href={companyUrl} openWindow>
              <Logo
                size={size}
                margin={size === 'small' ? {bottom: 'large'} : {right: 'small'}}
                logo={brandSettings && brandSettings.logo}
              />
            </ExternalLink>
          </LogoContainer>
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
