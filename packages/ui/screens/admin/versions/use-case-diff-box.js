/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import difference from 'lodash/difference';
import {Box, Text} from 'grommet';
import {FormNextLink} from 'grommet-icons';
import FormattedText from '../../../components/formatted-text';
import {DIFF_BOX_TYPES} from './constants';
import CrossedText from './crossed-text';

const Unchanged = () => <i>&nbsp;(Unchanged)</i>;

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

  const dpgDiff = difference(prevDPGIds, DPGIds);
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
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
            justify="between"
          >
            <Text weight={500} color="dark-2">
              Title
              {original.title === edit.title && <i>(Unchanged)</i>}
            </Text>
            {original.title !== edit.title && (
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {original.title}
              </CrossedText>
            )}
            <Text
              wordBreak="break-all"
              weight={500}
              size="large"
              margin={{top: 'small'}}
            >
              {edit.title}
            </Text>
          </Box>
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
            gap="small"
          >
            <Text weight={500} color="dark-2">
              Order
              {displayOrderIndex[0] === displayOrderIndex[1] && <Unchanged />}
            </Text>
            <Box direction="row" gap="xsmall">
              {displayOrderIndex[0] !== displayOrderIndex[1] && (
                <>
                  <CrossedText size="large" weight={500}>
                    {displayOrderIndex[0]}
                  </CrossedText>
                  <FormNextLink size="medium" />
                </>
              )}
              <Text size="large" weight={500}>
                {displayOrderIndex[1]}
              </Text>
            </Box>
          </Box>
          <Box
            border={{side: 'bottom', color: 'dark-4'}}
            pad={{horizontal: 'medium', vertical: 'medium'}}
            gap="small"
          >
            <Text weight={500} color="dark-2">
              Short description
              {original.shortDescription === edit.shortDescription && (
                <Unchanged />
              )}
            </Text>
            {original.shortDescription !== edit.shortDescription && (
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {original.shortDescription}
              </CrossedText>
            )}
            <Text
              wordBreak="break-all"
              weight={500}
              size="large"
              margin={{top: 'small'}}
            >
              {edit.shortDescription}
            </Text>
          </Box>
          <Box
            border={{side: 'bottom', color: 'dark-4'}}
            pad={{horizontal: 'medium', vertical: 'medium'}}
            gap="small"
          >
            <Text weight={500} color="dark-2">
              Long description
              {original.longDescription === edit.longDescription && (
                <Unchanged />
              )}
            </Text>
            {original.longDescription !== edit.longDescription && (
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {original.longDescription}
              </CrossedText>
            )}
            <Text
              wordBreak="break-all"
              weight={500}
              size="large"
              margin={{top: 'small'}}
            >
              {edit.longDescription}
            </Text>
          </Box>
          <Box
            border={{side: 'bottom', color: 'dark-4'}}
            pad={{horizontal: 'medium', vertical: 'medium'}}
            gap="small"
          >
            <Text weight={500} color="dark-2">
              Data objects
              {dpgDiff.length === 0 && <Unchanged />}
            </Text>
            <DataPointGroupsBox
              prev={dpgDiff.length > 0 ? original.dataPointGroups : []}
              current={edit.dataPointGroups}
            />
          </Box>
          <Box
            border={{side: 'bottom', color: 'dark-4'}}
            pad={{horizontal: 'medium', vertical: 'medium'}}
            gap="small"
          >
            <Text weight={500} color="dark-2">
              Default Opt settings
              {original.optInByDefault === edit.optInByDefault && <Unchanged />}
            </Text>
            <Box direction="row" gap="xsmall">
              {original.optInByDefault !== edit.optInByDefault && (
                <>
                  <CrossedText size="large" weight={500}>
                    {original.optInByDefault ? 'Opt in' : 'Opt out'}
                  </CrossedText>
                  <FormNextLink size="medium" />
                </>
              )}
              <Text weight={500} size="large">
                {edit.optInByDefault ? 'Opt in' : 'Opt out'}
              </Text>
            </Box>
          </Box>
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
                {original.warningMessage || <i>No warning</i>}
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
                {original.requiredMessage || <i>Not previously required</i>}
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
