import React, {useState, useEffect} from 'react';
import {Box, Grommet} from 'grommet';
import PropTypes from 'prop-types';
import makeDarkTheme from './theme/dark';

const Container = ({children, boxBackground, minBoxHeight, boxWidth}) => {
  const [theme, setTheme] = useState(null);
  useEffect(() => {
    function fetchTheme() {
      setTheme(
        makeDarkTheme({
          primary: '#28C001',
        }),
      );
    }

    if (theme) {
      return null;
    }
    const id = setTimeout(fetchTheme, 0);
    return () => clearTimeout(id);
  });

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
  boxBackground: PropTypes.string,
  minBoxHeight: PropTypes.string,
  boxWidth: PropTypes.string,
};

export default Container;
