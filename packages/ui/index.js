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

  const {image, color, opacity} = boxBackground || {};
  return (
    <Grommet full theme={theme}>
      <Box
        background={{color, opacity: `${opacity * 100}%`}}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
        }}
      />
      <Box
        {...props}
        background={{image}}
        width={boxWidth}
        style={{minHeight: minBoxHeight, ...style}}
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
