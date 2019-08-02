import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import FormattedText from '../../components/formatted-text';

const Tag = ({bgColor, color = 'light-1', icon, text, width}) => (
  <Box
    background={bgColor}
    round="medium"
    height="1.5em"
    width={width}
    align="center"
    justify="center"
  >
    <Box
      direction="row"
      justify="center"
      align="center"
      pad={{right: 'xsmall'}}
    >
      <Box pad={{right: 'xsmall'}}>{icon}</Box>
      <FormattedText
        id="reward-tag.text"
        defaultMessage={text}
        color={color}
        weight="bold"
        size="small"
      />
    </Box>
  </Box>
);

Tag.defaultProps = {
  color: 'light-1',
  icon: null,
  width: '3.5em',
};

Tag.propTypes = {
  bgColor: PropTypes.string.isRequired,
  color: PropTypes.string,
  icon: PropTypes.node,
  width: PropTypes.string,
  text: PropTypes.string.isRequired,
};

export default Tag;
