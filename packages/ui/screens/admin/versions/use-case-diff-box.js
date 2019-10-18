/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import {Box, Button as GrommetButton, Text} from 'grommet';
import styled from 'styled-components';
import FormattedText from '../../../components/formatted-text';
import Toggle from '../../../components/toggle';
import {DIFF_BOX_TYPES} from './constants';
import CrossedText from './crossed-text';

const Badge = styled(GrommetButton)`
  cursor: unset;
  > span {
    /*
      idk why it needs to be 18px to be perfectly centered
      maybe capital letters?
    */
    line-height: 18px;
  }
`;

const DataPointGroupsBox = ({title, crossed}) => (
  <Box
    align="center"
    justify="center"
    flex={{shrink: 0}}
    margin={{bottom: 'small'}}
    background="light-1"
    round="medium"
  >
    <Badge
      type="label"
      label={
        crossed ? (
          <CrossedText color="dark-2" size="small" weight={400}>
            {title}
          </CrossedText>
        ) : (
          <Text color="dark-2" size="small" weight={400}>
            {title}
          </Text>
        )
      }
    />
  </Box>
);

DataPointGroupsBox.defaultProps = {
  crossed: false,
};
DataPointGroupsBox.propTypes = {
  title: PropTypes.string.isRequired,
  crossed: PropTypes.bool,
};

const UseCaseDiffBox = ({type, original, edit}) => {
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
        <Box
          background={DIFF_BOX_TYPES[type].color}
          gap="small"
          pad={{horizontal: 'medium', vertical: 'medium'}}
          border={{side: 'bottom', color: 'dark-4'}}
        >
          <Box pad={{top: 'xsmall'}} justify="between" direction="row">
            <CrossedText wordBreak="break-all" weight={500} size="large">
              {original.title}
            </CrossedText>
            <Box direction="row" gap="small">
              <Toggle onChange={() => {}} checked={original.optInByDefault} />
              <FormattedText
                id="create-use-case.default-opt"
                defaultMessage="Default set to {optInByDefault}"
                values={{
                  optInByDefault: original.optInByDefault
                    ? 'Opt in'
                    : 'Opt out',
                }}
                size="small"
              />
            </Box>
          </Box>
          <CrossedText wordBreak="break-all" color="dark-2">
            {original.shortDescription}
          </CrossedText>
          <CrossedText wordBreak="break-all" color="dark-2">
            {original.longDescription}
          </CrossedText>
          <Box
            direction="row"
            pad={{vertical: 'medium'}}
            flex={{grow: 1}}
            wrap
            gap="small"
          >
            {original.dataPointGroups &&
              original.dataPointGroups.map(dpg => (
                <DataPointGroupsBox key={dpg.id} title={dpg.title} crossed />
              ))}
          </Box>
        </Box>
      )}
      <Box
        background={DIFF_BOX_TYPES[type]}
        gap="small"
        pad={{horizontal: 'medium', vertical: 'medium'}}
      >
        <Box pad={{top: 'xsmall'}} justify="between" direction="row">
          <Text wordBreak="break-all" weight={500} size="large">
            {edit.title}
          </Text>
          <Box direction="row" gap="small">
            <Toggle checked={edit.optInByDefault} onChange={() => {}} />
            <FormattedText
              id="create-use-case.default-opt"
              defaultMessage="Default set to {optInByDefault}"
              values={{
                optInByDefault: edit.optInByDefault ? 'Opt in' : 'Opt out',
              }}
              size="small"
            />
          </Box>
        </Box>
        <Text wordBreak="break-all" color="dark-2">
          {edit.shortDescription}
        </Text>
        <Text wordBreak="break-all" color="dark-2">
          {edit.longDescription}
        </Text>
        <Box
          direction="row"
          pad={{vertical: 'medium'}}
          flex={{grow: 1}}
          wrap
          gap="small"
        >
          {edit.dataPointGroups &&
            edit.dataPointGroups.map(dpg => (
              <DataPointGroupsBox key={dpg.id} title={dpg.title} />
            ))}
        </Box>
      </Box>
    </Box>
  );
};

UseCaseDiffBox.propTypes = {
  type: PropTypes.string.isRequired,
  original: PropTypes.object.isRequired,
  edit: PropTypes.object.isRequired,
};

export default UseCaseDiffBox;
