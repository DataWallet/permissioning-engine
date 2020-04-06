import React from 'react';
import {Box, Grommet, Image, ResponsiveContext} from 'grommet';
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

  let image;
  let color;
  let opacity;
  if (typeof boxBackground === 'string') {
    color = boxBackground;
    opacity = 1;
  } else if (boxBackground) {
    ({color, image, opacity} = boxBackground);
  }

  if (typeof opacity === 'string') {
    opacity = +opacity;
  }

  return (
    <Grommet full theme={theme}>
      <ResponsiveContext.Consumer>
        {size => (
          <>
            <Box
              width={boxWidth}
              height="100%"
              pad={
                size !== 'small'
                  ? undefined
                  : {vertical: 'large', horizontal: 'medium'}
              }
              style={{minHeight: minBoxHeight, ...style}}
              {...props}
            >
              {children}
            </Box>{' '}
            <Box
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                pointerEvents: 'none',
                zIndex: -1,
              }}
              background={{color}}
            >
              <Image
                src={image}
                style={{opacity, height: '100vh', width: '100vw'}}
                fit="cover"
              />
            </Box>
          </>
        )}
      </ResponsiveContext.Consumer>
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
