/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import * as R from 'ramda';
import {Box, Text} from 'grommet';
import FormattedText from '../../../components/formatted-text';
import {DIFF_BOX_TYPES} from './constants';
import CrossedText from '../../../components/crossed-text';

const CompanySettingsDiffBox = ({diff}) => {
  const isNew = Object.keys(diff.original || {}).length === 0;
  return (
    <Box
      round="small"
      border={{color: 'light-5'}}
      width="xlarge"
      margin={{vertical: 'medium'}}
      overflow="hidden"
    >
      <Box
        pad={{horizontal: 'medium', vertical: 'medium'}}
        border={{side: 'bottom', color: 'light-2'}}
      >
        <FormattedText
          weight={500}
          size="large"
          id="versions.diff-box-text"
          defaultMessage={`${
            isNew ? 'Deployed initial' : 'Updated'
          } company public information`}
        />
      </Box>
      <Box
        background={DIFF_BOX_TYPES[isNew ? 'ADDED' : 'EDIT'].color}
        gap="small"
      >
        {[
          ['phone', 'Customer contact phone'],
          ['serviceHours', 'Customer service hours'],
          ['address', 'Street / PO Box Address'],
          ['city', 'City'],
          ['state', 'State'],
          ['zip', 'ZIP'],
          ['privacy', 'Privacy policy'],
        ]
          .map(
            ([key, displayName]) =>
              !R.equals(
                R.path(['original', key], diff),
                R.path(['edit', key], diff),
              ) && (
                <Box
                  key={key}
                  pad={{horizontal: 'medium', vertical: 'medium'}}
                  border={{side: 'bottom', color: 'dark-4'}}
                >
                  <Text weight={500} color="dark-2">
                    {displayName}
                  </Text>
                  {key === 'privacy' && (
                    <Text
                      wordBreak="break-all"
                      size="large"
                      weight={500}
                      margin={{top: 'small'}}
                    >
                      Changed copy of the privacy policy.
                    </Text>
                  )}
                  {key !== 'privacy' && (
                    <>
                      {R.path(['original', key], diff) && (
                        <CrossedText
                          wordBreak="break-all"
                          weight={500}
                          size="large"
                          color="dark-2"
                        >
                          {R.path(['original', key], diff)}
                        </CrossedText>
                      )}
                      <Text
                        wordBreak="break-all"
                        weight={500}
                        size="large"
                        margin={{top: 'small'}}
                      >
                        {R.path(['edit', key], diff) || 'No text available'}
                      </Text>
                    </>
                  )}
                </Box>
              ),
          )
          .filter(Boolean)}
      </Box>
    </Box>
  );
};

CompanySettingsDiffBox.propTypes = {
  diff: PropTypes.shape({
    original: PropTypes.object,
    edit: PropTypes.object,
  }).isRequired,
};

export default CompanySettingsDiffBox;
