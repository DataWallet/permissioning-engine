/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import * as R from 'ramda';
import {Box, Text} from 'grommet';
import {FormNextLink} from 'grommet-icons';
import {EDITED, UNCHANGED} from '@datawallet/constants/diff-types';
import CrossedText from './crossed-text';
import DefaultDiffBox from './default-diff-box';
import SourcesBox from './source-box';

const Unchanged = () => <i> (Unchanged) </i>;

const EXCLUDED_KEYS = [
  'optInByDefault',
  'dataPointGroups',
  'useCaseCategoryId',
];

const UseCaseDiffBox = ({diff, errors}) => {
  return (
    <DefaultDiffBox
      dataType="use case"
      diff={R.omit(EXCLUDED_KEYS, diff)}
      errors={errors}
    >
      <Box
        border={{side: 'bottom', color: 'dark-4'}}
        pad={{horizontal: 'medium', vertical: 'medium'}}
        gap="small"
      >
        <Text weight={500} color="dark-2">
          Data point groups
          {diff.dataPointGroups.type === UNCHANGED && <Unchanged />}
        </Text>
        <SourcesBox
          prev={diff.dataPointGroups.previousData}
          current={diff.dataPointGroups.newData}
          type={diff.dataPointGroups.type}
        />
      </Box>
      <Box
        border={{side: 'bottom', color: 'dark-4'}}
        pad={{horizontal: 'medium', vertical: 'medium'}}
        gap="small"
      >
        <Text weight={500} color="dark-2">
          Default Opt settings
          {diff.optInByDefault.type === UNCHANGED && <Unchanged />}
        </Text>
        <Box direction="row" gap="xsmall">
          {diff.optInByDefault.type === EDITED && (
            <>
              <CrossedText size="large" weight={500}>
                {diff.optInByDefault.previousData ? 'Opt in' : 'Opt out'}
              </CrossedText>
              <FormNextLink size="medium" />
            </>
          )}
          <Text weight={500} size="large">
            {diff.optInByDefault.newData ? 'Opt in' : 'Opt out'}
          </Text>
        </Box>
      </Box>
    </DefaultDiffBox>
  );
};

UseCaseDiffBox.defaultProps = {
  errors: {},
};

UseCaseDiffBox.propTypes = {
  errors: PropTypes.objectOf(PropTypes.string),
  diff: PropTypes.shape({
    type: PropTypes.string.isRequired,
    dataPointGroups: PropTypes.shape({
      type: PropTypes.string.isRequired,
      newData: PropTypes.array,
      previousData: PropTypes.array,
    }),
    optInByDefault: PropTypes.shape({
      type: PropTypes.string.isRequired,
      newData: PropTypes.bool,
      previousData: PropTypes.bool,
    }),
  }).isRequired,
};

export default UseCaseDiffBox;
