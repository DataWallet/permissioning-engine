/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import difference from 'lodash/difference';
import {Box, Text} from 'grommet';
import {FormNextLink} from 'grommet-icons';
import FormattedText from '../../../components/formatted-text';
import {DIFF_BOX_TYPES} from './constants';
import CrossedText from './crossed-text';

const DataPointGroupsBox = ({prev, current}) => (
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

DataPointGroupsBox.defaultProps = {
  prev: [],
  current: [],
};
DataPointGroupsBox.propTypes = {
  prev: PropTypes.arrayOf(PropTypes.shape({title: PropTypes.string})),
  current: PropTypes.arrayOf(PropTypes.shape({title: PropTypes.string})),
};

const UseCaseDiffBox = ({type, original, edit, displayOrderIndex}) => {
  const prevDPGIds = original.dataPointGroups
    ? original.dataPointGroups.map(dpg => dpg.id)
    : [];
  const DPGIds = edit.dataPointGroups
    ? edit.dataPointGroups.map(dpg => dpg.id)
    : [];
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
          defaultMessage={`${DIFF_BOX_TYPES[type].text} use case`}
        />
      </Box>
      {type === 'EDIT' && (
        <Box background={DIFF_BOX_TYPES[type].color} gap="small">
          {original.title !== edit.title && (
            <Box
              pad={{horizontal: 'medium', vertical: 'medium'}}
              border={{side: 'bottom', color: 'dark-4'}}
              justify="between"
            >
              <Text weight={500} color="dark-2">
                Title
              </Text>
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {original.title}
              </CrossedText>
              <Text
                wordBreak="break-all"
                weight={500}
                size="large"
                margin={{top: 'small'}}
              >
                {edit.title}
              </Text>
            </Box>
          )}
          {displayOrderIndex[0] !== displayOrderIndex[1] && (
            <Box
              pad={{horizontal: 'medium', vertical: 'medium'}}
              border={{side: 'bottom', color: 'dark-4'}}
              gap="small"
            >
              <Text weight={500} color="dark-2">
                Order
              </Text>
              <Box direction="row" gap="xsmall">
                <CrossedText size="large" weight={500}>
                  {displayOrderIndex[0]}
                </CrossedText>
                <FormNextLink size="medium" />
                <Text size="large" weight={500}>
                  {displayOrderIndex[1]}
                </Text>
              </Box>
            </Box>
          )}
          {original.shortDescription !== edit.shortDescription && (
            <Box
              border={{side: 'bottom', color: 'dark-4'}}
              pad={{horizontal: 'medium', vertical: 'medium'}}
              gap="small"
            >
              <Text weight={500} color="dark-2">
                Short description
              </Text>
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {original.shortDescription}
              </CrossedText>
              <Text
                wordBreak="break-all"
                weight={500}
                size="large"
                margin={{top: 'small'}}
              >
                {edit.shortDescription}
              </Text>
            </Box>
          )}
          {original.longDescription !== edit.longDescription && (
            <Box
              border={{side: 'bottom', color: 'dark-4'}}
              pad={{horizontal: 'medium', vertical: 'medium'}}
              gap="small"
            >
              <Text weight={500} color="dark-2">
                Long description
              </Text>
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {original.longDescription}
              </CrossedText>
              <Text
                wordBreak="break-all"
                weight={500}
                size="large"
                margin={{top: 'small'}}
              >
                {edit.longDescription}
              </Text>
            </Box>
          )}
          {difference(prevDPGIds, DPGIds).length > 0 && (
            <Box
              border={{side: 'bottom', color: 'dark-4'}}
              pad={{horizontal: 'medium', vertical: 'medium'}}
              gap="small"
            >
              <Text weight={500} color="dark-2">
                Data objects
              </Text>
              <DataPointGroupsBox
                prev={original.dataPointGroups}
                current={edit.dataPointGroups}
              />
            </Box>
          )}
          {original.optInByDefault !== edit.optInByDefault && (
            <Box
              border={{side: 'bottom', color: 'dark-4'}}
              pad={{horizontal: 'medium', vertical: 'medium'}}
              gap="small"
            >
              <Text weight={500} color="dark-2">
                Default Opt settings
              </Text>
              <Box direction="row" gap="xsmall">
                <CrossedText size="large" weight={500}>
                  {original.optInByDefault ? 'Opt in' : 'Opt out'}
                </CrossedText>
                <FormNextLink size="medium" />
                <Text weight={500} size="large">
                  {edit.optInByDefault ? 'Opt in' : 'Opt out'}
                </Text>
              </Box>
            </Box>
          )}
          {original.warningMessage !== edit.warningMessage && (
            <Box
              pad={{horizontal: 'medium', vertical: 'medium'}}
              border={{side: 'bottom', color: 'dark-4'}}
              justify="between"
            >
              <Text weight={500} color="dark-2">
                Warning Message
              </Text>
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {original.warningMessage}
              </CrossedText>
              <Text
                wordBreak="break-all"
                weight={500}
                size="large"
                margin={{top: 'small'}}
              >
                {edit.warningMessage}
              </Text>
            </Box>
          )}
          {original.requiredMessage !== edit.requiredMessage && (
            <Box
              pad={{horizontal: 'medium', vertical: 'medium'}}
              border={{side: 'bottom', color: 'dark-4'}}
              justify="between"
            >
              <Text weight={500} color="dark-2">
                Required Message
              </Text>
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {original.requiredMessage}
              </CrossedText>
              <Text
                wordBreak="break-all"
                weight={500}
                size="large"
                margin={{top: 'small'}}
              >
                {edit.requiredMessage}
              </Text>
            </Box>
          )}
        </Box>
      )}
      {type !== 'EDIT' && (
        <Box
          background={DIFF_BOX_TYPES[type].color}
          pad={{horizontal: 'medium', vertical: 'medium'}}
          gap="small"
          border={{side: 'bottom', color: 'dark-4'}}
        >
          <Text size="large" weight={500}>
            {original.title}
          </Text>
        </Box>
      )}
    </Box>
  );
};

UseCaseDiffBox.propTypes = {
  type: PropTypes.string.isRequired,
  original: PropTypes.object.isRequired,
  edit: PropTypes.object.isRequired,
  displayOrderIndex: PropTypes.arrayOf(PropTypes.number).isRequired,
};

export default UseCaseDiffBox;
