import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import CrossedText from './crossed-text';

const SourceBox = ({prev, current, type}) => (
  <Box gap="small">
    {type === 'EDITED' && (
      <Box direction="row" gap="medium">
        {prev.map(({title}) => (
          <CrossedText weight={500} color="dark-2">
            {title}
          </CrossedText>
        ))}
      </Box>
    )}
    <Box direction="row" gap="medium">
      {current.map(({title}) => (
        <Text weight={500}>{title}</Text>
      ))}
    </Box>
  </Box>
);

SourceBox.defaultProps = {
  prev: [],
  current: [],
};
SourceBox.propTypes = {
  prev: PropTypes.arrayOf(PropTypes.shape({title: PropTypes.array})),
  current: PropTypes.arrayOf(PropTypes.shape({title: PropTypes.array})),
  type: PropTypes.string.isRequired,
};

export default SourceBox;
