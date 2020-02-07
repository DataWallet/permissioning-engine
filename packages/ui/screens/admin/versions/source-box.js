import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import CrossedText from './crossed-text';

const SourceBox = ({prev, current, type}) => (
  <Box gap="small">
    {type === 'EDITED' && (
      <Box direction="row" gap="medium">
        {prev.map(({title, name}) => (
          <CrossedText key={title || name} weight={500} color="dark-2">
            {title || name}
          </CrossedText>
        ))}
      </Box>
    )}
    <Box direction="row" gap="medium">
      {current.map(({title, name}) => (
        <Text key={title || name} weight={500}>
          {title || name}
        </Text>
      ))}
    </Box>
  </Box>
);

SourceBox.defaultProps = {
  prev: [],
  current: [],
  type: '',
};
SourceBox.propTypes = {
  prev: PropTypes.arrayOf(
    PropTypes.shape({title: PropTypes.string, name: PropTypes.string}),
  ),
  current: PropTypes.arrayOf(
    PropTypes.shape({title: PropTypes.string, name: PropTypes.string}),
  ),
  type: PropTypes.string,
};

export default SourceBox;
