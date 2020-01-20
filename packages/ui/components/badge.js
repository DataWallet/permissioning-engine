import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {Box, Text, ThemeContext} from 'grommet';
import {getContrast} from 'polished';

const BadgeItem = styled.div`
  span {
    /*
      idk why it needs to be 18px to be perfectly centered
      maybe capital letters?
    */
    line-height: 18px;
  }
  svg {
    fill: currentColor;
    stroke: currentColor;
  }
`;

export default function Badge({label, color, ...boxProps}) {
  const {global: globalTheme} = useContext(ThemeContext);
  const contrastLight = getContrast(
    globalTheme.colors[color || 'primary'],
    globalTheme.colors['light-2'],
  );
  const contrastDark = getContrast(
    globalTheme.colors[color || 'primary'],
    globalTheme.colors['dark-2'],
  );

  return (
    <Box
      align="center"
      justify="center"
      flex={{shrink: 0}}
      background={color}
      border={{color, size: '2px'}}
      round="medium"
      pad={{horizontal: '8px', vertical: '4px'}}
      width="fit-content"
      {...boxProps}
    >
      <BadgeItem>
        <Text color={contrastDark > contrastLight ? 'dark-2' : 'light-2'}>
          {label}
        </Text>
      </BadgeItem>
    </Box>
  );
}

Badge.propTypes = {
  label: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  ...Box.propTypes,
};
