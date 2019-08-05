import React from 'react';
import {Box, Grommet} from 'grommet';
import PropTypes from 'prop-types';

const Container = ({
  children,
  boxBackground,
  minBoxHeight,
  boxWidth,
  theme,
}) => {
  if (!theme) {
    return null;
  }

  return (
    <Grommet full theme={theme} style={{overflow: 'hidden'}}>
      <Box
        background={boxBackground}
        width={boxWidth}
        style={{minHeight: minBoxHeight}}
      >
        {children}
      </Box>
    </Grommet>
  );
};

Container.defaultProps = {
  boxBackground: 'dark-2',
  boxWidth: '100vw',
  minBoxHeight: '100vh',
};

Container.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  boxBackground: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  minBoxHeight: PropTypes.string,
  boxWidth: PropTypes.string,
  // eslint-disable-next-line react/forbid-prop-types
  theme: PropTypes.object.isRequired,
};

export default Container;
