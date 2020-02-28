/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import * as R from 'ramda';
import capitalize from 'lodash/capitalize';
import FormattedText from '../../../components/formatted-text';
import {DIFF_BOX_TYPES} from './constants';
import CrossedText from './crossed-text';
import ErrorText from './error-text';

const Unchanged = () => <i> (Unchanged)</i>;

const EXCLUDED_KEYS = ['type'];

const diffKeyLabelMap = {
  displayOrderDiff: 'Display Order',
  ccpaPITag: 'CCPA PI tag',
  requiredMessage: 'Required message',
  warningMessage: 'Warning message',
  longDescription: 'Long description',
  shortDescription: 'Short description',
};

const DefaultDiffBox = ({dataType, diff, errors, children}) => {
  return (
    <Box
      round="small"
      border={{color: 'light-5'}}
      margin={{vertical: 'medium'}}
      overflow="hidden"
    >
      <Box>
        <Box gap="small" border={{side: 'bottom', color: 'dark-4'}}>
          <Box pad={{horizontal: 'medium', vertical: 'medium'}}>
            <FormattedText
              weight={500}
              size="large"
              id="versions.diff-box-text"
              defaultMessage={`${DIFF_BOX_TYPES[diff.type].text} ${dataType}`}
            />
          </Box>
          <Box
            background={DIFF_BOX_TYPES[diff.type].color}
            border={{side: 'bottom', color: 'dark-4'}}
            gap="small"
          >
            {Object.keys(R.omit(EXCLUDED_KEYS, diff))
              .filter(key => Boolean(diff[key]))
              .map(key => {
                const value = diff[key];
                console.log(key, value);
                return (
                  <Box
                    key={key}
                    pad={{horizontal: 'medium', vertical: 'medium'}}
                    border={{side: 'bottom', color: 'dark-4'}}
                  >
                    <Text weight={500} color="dark-2">
                      {diffKeyLabelMap[key] || capitalize(key)}
                      {value.type === 'UNCHANGED' && <Unchanged />}
                    </Text>
                    <Text
                      wordBreak="break-all"
                      weight={500}
                      margin={{top: 'small'}}
                    >
                      {value.newData}
                    </Text>
                    {value.type === 'EDITED' && (
                      <CrossedText
                        wordBreak="break-all"
                        weight={500}
                        color="dark-2"
                      >
                        {value.previousData}
                      </CrossedText>
                    )}
                  </Box>
                );
              })}
            {children}
          </Box>
        </Box>
      </Box>
      {Object.keys(errors).length > 0 && (
        <Box
          background={DIFF_BOX_TYPES.DELETED.color}
          pad={{horizontal: 'medium', vertical: 'medium'}}
          gap="small"
          border={{side: 'bottom', color: 'dark-4'}}
        >
          <Text weight={500} color="dark-2">
            Errors
          </Text>
          {Object.keys(errors).map(key => (
            <ErrorText key={key}>{errors[key]}</ErrorText>
          ))}
        </Box>
      )}
    </Box>
  );
};

DefaultDiffBox.defaultProps = {
  errors: {},
  children: null,
};

DefaultDiffBox.propTypes = {
  dataType: PropTypes.string.isRequired,
  diff: PropTypes.shape({
    type: PropTypes.string,
  }).isRequired,
  errors: PropTypes.objectOf(PropTypes.string),
  children: PropTypes.node,
};

export default DefaultDiffBox;
