/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import * as R from 'ramda';
import {UNCHANGED} from '@datawallet/constants/diff-types';
import {Box, Text} from 'grommet';
import {THIRD_PARTY_TYPES} from '@datawallet/constants/ccpa';
import DefaultDiffBox from './default-diff-box';
import SourcesBox from './source-box';

const Unchanged = () => <i> (Unchanged)</i>;

const EXCLUDED_KEYS = ['externalId', 'dataSources', 'businessCategories'];

const DataPointsGroupDiffBox = ({diff, errors, businessCategories}) => {
  if (!diff.businessCategories) {
    // eslint-disable-next-line no-param-reassign
    diff.businessCategories = {newData: [], previousData: [], type: UNCHANGED};
  }

  const currentBusinessCategories = (diff.businessCategories.newData || []).map(
    ({id, categoryType}) => ({
      categoryType,
      ...businessCategories.find(bc => bc.id === id),
    }),
  );
  const prevBusinessCategories = (
    diff.businessCategories.previousData || []
  ).map(({id, categoryType}) => ({
    categoryType,
    ...businessCategories.find(bc => bc.id === id),
  }));

  return (
    <DefaultDiffBox
      dataType="data object"
      diff={R.omit(EXCLUDED_KEYS, diff)}
      errors={errors}
    >
      <Box
        border={{side: 'bottom', color: 'dark-4'}}
        pad={{horizontal: 'medium', vertical: 'medium'}}
        gap="small"
      >
        <Text weight={500} color="dark-2">
          Data sources
          {diff.dataSources.type === UNCHANGED && <Unchanged />}
        </Text>
        <SourcesBox
          prev={diff.dataSources.previousData}
          current={diff.dataSources.newData}
          type={diff.dataSources.type}
        />
      </Box>
      <Box
        border={{side: 'bottom', color: 'dark-4'}}
        pad={{horizontal: 'medium', vertical: 'medium'}}
        gap="small"
      >
        <Text weight={500} color="dark-2">
          Buyers
          {diff.businessCategories.type === UNCHANGED && <Unchanged />}
        </Text>
        <SourcesBox
          prev={prevBusinessCategories.filter(
            bc => bc.categoryType === THIRD_PARTY_TYPES.BUYERS,
          )}
          current={currentBusinessCategories.filter(
            bc => bc.categoryType === THIRD_PARTY_TYPES.BUYERS,
          )}
          type={diff.businessCategories.type}
        />
      </Box>
      <Box
        border={{side: 'bottom', color: 'dark-4'}}
        pad={{horizontal: 'medium', vertical: 'medium'}}
        gap="small"
      >
        <Text weight={500} color="dark-2">
          Shares
          {diff.businessCategories.type === UNCHANGED && <Unchanged />}
        </Text>
        <SourcesBox
          prev={prevBusinessCategories.filter(
            bc => bc.categoryType === THIRD_PARTY_TYPES.SHARES,
          )}
          current={currentBusinessCategories.filter(
            bc => bc.categoryType === THIRD_PARTY_TYPES.SHARES,
          )}
          type={diff.businessCategories.type}
        />
      </Box>
    </DefaultDiffBox>
  );
};

DataPointsGroupDiffBox.defaultProps = {
  errors: {},
};

DataPointsGroupDiffBox.propTypes = {
  diff: PropTypes.shape({
    type: PropTypes.string,
    businessCategories: PropTypes.object,
    dataSources: PropTypes.object,
  }).isRequired,
  businessCategories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.string,
    }),
  ).isRequired,
  errors: PropTypes.objectOf(PropTypes.string),
};

export default DataPointsGroupDiffBox;
