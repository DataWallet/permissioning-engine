import React from 'react';
import {Box, Grommet} from 'grommet';
import PropTypes from 'prop-types';

const Container = ({
  children,
  boxBackground,
  minBoxHeight,
  boxWidth,
  theme,
  style,
  ...props
}) => {
  if (!theme) {
    return null;
  }

  return (
    <Grommet full theme={theme}>
      <Box
        width={boxWidth}
        background="#efeff4"
        style={{minHeight: minBoxHeight, ...style}}
        {...props}
        height="100%"
      >
        {children}
      </Box>
    </Grommet>
  );
};

Container.defaultProps = {
  boxBackground: 'dark-2',
  boxWidth: '100vw',
  minBoxHeight: '100%',
  style: {},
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
  // eslint-disable-next-line react/forbid-prop-types
  style: PropTypes.object,
};

export default Container;
