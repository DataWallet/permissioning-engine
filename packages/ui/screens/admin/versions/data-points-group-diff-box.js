/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import * as R from 'ramda';
import {Box, Text} from 'grommet';
import CrossedText from './crossed-text';
import DefaultDiffBox from './default-diff-box';

const Unchanged = () => <i> (Unchanged)</i>;

const DataSourcesBox = ({prev, current}) => (
  <Box gap="small">
    <Box direction="row" gap="medium">
      {prev.map(({title}) => (
        <CrossedText size="large" weight={500} color="dark-2">
          {title}
        </CrossedText>
      ))}
    </Box>
    <Box direction="row" gap="medium">
      {current.map(({title}) => (
        <Text size="large" weight={500}>
          {title}
        </Text>
      ))}
    </Box>
  </Box>
);

DataSourcesBox.defaultProps = {
  prev: [],
  current: [],
};
DataSourcesBox.propTypes = {
  prev: PropTypes.arrayOf(PropTypes.shape({title: PropTypes.string})),
  current: PropTypes.arrayOf(PropTypes.shape({title: PropTypes.string})),
};

const DataPointsGroupDiffBox = ({diff, errors, dataSources}) => {
  const prevDataSources = (diff.prevDataSources || [])
    .map(id => dataSources.find(x => x.id === id))
    .filter(Boolean);
  const currentDataSources = (diff.dataSources || [])
    .map(id => dataSources.find(x => x.id === id))
    .filter(Boolean);

  const dsDiff = R.difference(
    diff.prevDataSources || [],
    diff.dataSources || [],
  );
  return (
    <DefaultDiffBox dataType="data object" diff={diff} errors={errors}>
      <Box
        pad={{horizontal: 'medium', vertical: 'medium'}}
        border={{side: 'bottom', color: 'dark-4'}}
      >
        <Text weight={500} color="dark-2">
          CCPA PI Tag
          {diff.prevCcpaPITag === diff.ccpaPITag && <Unchanged />}
        </Text>
        {diff.prevCcpaPITag !== diff.ccpaPITag && (
          <CrossedText
            wordBreak="break-all"
            weight={500}
            size="large"
            color="dark-2"
          >
            {diff.prevCcpaPITag}
          </CrossedText>
        )}
        <Text
          wordBreak="break-all"
          weight={500}
          size="large"
          margin={{top: 'small'}}
        >
          {diff.ccpaPITag}
        </Text>
      </Box>
      <Box
        pad={{horizontal: 'medium', vertical: 'medium'}}
        border={{side: 'bottom', color: 'dark-4'}}
      >
        <Text weight={500} color="dark-2">
          External ID
          {diff.prevExternalId === diff.externalId && <Unchanged />}
        </Text>
        {diff.prevExternalId !== diff.externalId && (
          <CrossedText
            wordBreak="break-all"
            weight={500}
            size="large"
            color="dark-2"
          >
            {diff.prevExternalId}
          </CrossedText>
        )}
        <Text
          wordBreak="break-all"
          weight={500}
          size="large"
          margin={{top: 'small'}}
        >
          {diff.externalId}
        </Text>
      </Box>
      <Box
        border={{side: 'bottom', color: 'dark-4'}}
        pad={{horizontal: 'medium', vertical: 'medium'}}
        gap="small"
      >
        <Text weight={500} color="dark-2">
          Data sources
          {dsDiff.length === 0 && <Unchanged />}
        </Text>
        <DataSourcesBox
          prev={dsDiff.length > 0 ? prevDataSources : []}
          current={currentDataSources}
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
    prevTitle: PropTypes.string,
    prevDescription: PropTypes.string,
    title: PropTypes.string,
    displayOrderIndex: PropTypes.arrayOf(PropTypes.string),
    description: PropTypes.string,
    dataSources: PropTypes.arrayOf(PropTypes.string),
    prevDataSources: PropTypes.arrayOf(PropTypes.string),
    ccpaPITag: PropTypes.string,
    prevCcpaPITag: PropTypes.string,
    externalId: PropTypes.string,
    prevExternalId: PropTypes.string,
    prevBuyers: PropTypes.arrayOf(PropTypes.string),
    prevShares: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  dataSources: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.string,
    }),
  ).isRequired,
  errors: PropTypes.objectOf(PropTypes.string),
};

export default DataPointsGroupDiffBox;
