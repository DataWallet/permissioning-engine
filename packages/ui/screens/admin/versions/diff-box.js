/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import FormattedText from '../../../components/formatted-text';
import {DIFF_BOX_TYPES} from './constants';
import CrossedText from './crossed-text';

const DiffBox = ({dataType, diff}) => {
  return (
    <Box
      round="small"
      border={{color: 'light-5'}}
      width="xlarge"
      margin={{vertical: 'medium'}}
    >
      <Box
        pad={{horizontal: 'medium', vertical: 'medium'}}
        border={{side: 'bottom', color: 'light-2'}}
      >
        <FormattedText
          weight={500}
          size="large"
          id="versions.diff-box-text"
          defaultMessage={`${DIFF_BOX_TYPES[diff.type].text} ${dataType}`}
        />
      </Box>
      {diff.type === 'EDIT' && (
        <Box
          background={DIFF_BOX_TYPES[diff.type].color}
          gap="small"
          pad={{horizontal: 'medium', vertical: 'medium'}}
          border={{side: 'bottom', color: 'dark-4'}}
        >
          <CrossedText wordBreak="break-all" weight={500} size="large">
            {diff.prevTitle || diff.title}
          </CrossedText>
          <CrossedText wordBreak="break-all" color="dark-2">
            {diff.prevDescription || diff.description}
          </CrossedText>
        </Box>
      )}
      <Box
        background={DIFF_BOX_TYPES[diff.type]}
        gap="small"
        pad={{horizontal: 'medium', vertical: 'medium'}}
      >
        <Text wordBreak="break-all" weight={500} size="large">
          {diff.title}
        </Text>
        <Text wordBreak="break-all" color="dark-2">
          {diff.description}
        </Text>
      </Box>
    </Box>
  );
};

DiffBox.propTypes = {
  dataType: PropTypes.string.isRequired,
  diff: PropTypes.shape({
    type: PropTypes.string,
    prevTitle: PropTypes.string,
    prevDescription: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
};

export default DiffBox;
