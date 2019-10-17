/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import {Box, Button as GrommetButton, Text} from 'grommet';
import styled from 'styled-components';
import values from 'lodash';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import TextArea from '../../../components/text-area';
import Toggle from '../../../components/toggle';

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

const DataPointsGroupBox = ({title, crossed}) => (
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

DataPointsGroupBox.defaultProps = {
  crossed: false,
};
DataPointsGroupBox.propTypes = {
  title: PropTypes.string.isRequired,
  crossed: PropTypes.bool,
};

const CrossedText = styled(Text)`
  text-decoration: line-through;
`;
const DIFF_BOX_TYPES = {
  ADDED: {color: 'added', text: 'Added a new'},
  DELETE: {color: 'deleted', text: 'Removed a'},
  EDIT: {color: 'edited', text: 'Edited a'},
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
              <Toggle onChange={() => {}} checked={original.defaultSetting} />
              <FormattedText
                id="create-use-case.default-opt"
                defaultMessage="Default set to {defaultSetting}"
                values={{
                  defaultSetting: original.defaultSetting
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
                <DataPointsGroupBox key={dpg.id} title={dpg.title} crossed />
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
            <Toggle checked={edit.defaultSetting} onChange={() => {}} />
            <FormattedText
              id="create-use-case.default-opt"
              defaultMessage="Default set to {defaultSetting}"
              values={{
                defaultSetting: edit.defaultSetting ? 'Opt in' : 'Opt out',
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
              <DataPointsGroupBox key={dpg.id} title={dpg.title} />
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
    useCases: PropTypes.arrayOf(PropTypes.object),
    categories: PropTypes.arrayOf(PropTypes.object),
    dataPointGroups: PropTypes.arrayOf(PropTypes.object),
    dataSources: PropTypes.arrayOf(PropTypes.object),
  }).isRequired,
};

export default function Diff({
  description,
  diff,
  onInputChange,
  onDeployClick,
}) {
  const noChanges = values(diff).every(x => x.length === 0);
  return (
    <Box>
      <Box
        pad={{top: 'large', horizontal: 'large', bottom: 'medium'}}
        border={{side: 'horizontal', color: 'light-2'}}
      >
        <TextArea
          placeholder="Deployment Description"
          value={description}
          name="description"
          onChange={onInputChange}
          disabled={noChanges}
        />
        <Box direction="row" justify="end" pad={{vertical: 'medium'}}>
          <Button
            plain
            disabled={noChanges}
            label={
              <FormattedText
                id="versions.cancel-btn"
                defaultMessage="Cancel"
                color="dark-2"
                size="large"
              />
            }
          />
          <Box width="small">
            <Button
              primary
              disabled={noChanges}
              label={
                <FormattedText
                  id="versions.deployemnt-btn"
                  defaultMessage="Deploy"
                  color="light-1"
                />
              }
              onClick={onDeployClick}
            />
          </Box>
        </Box>
      </Box>
      <Box pad={{vertical: 'medium', horizontal: 'medium'}}>
        <FormattedText
          id="versions.changes-title"
          defaultMessage="Changes"
          weight={500}
          size="xlarge"
        />
        {noChanges && (
          <Box pad={{vertical: 'medium'}}> There are no changes.</Box>
        )}
        {diff.useCases.map(c => (
          <UseCaseDiffBox {...c} />
        ))}
        {diff.categories.map(c => (
          <DiffBox dataType="use case category" diff={c} />
        ))}
        {diff.dataPointGroups.map(c => (
          <DiffBox dataType="data points group" diff={c} />
        ))}
        {diff.dataSources.map(c => (
          <DiffBox dataType="data sources" diff={c} />
        ))}
      </Box>
    </Box>
  );
}

Diff.defaultProps = {
  description: '',
};

Diff.propTypes = {
  description: PropTypes.string,
  diff: DiffBox.propTypes.diff.isRequired,
  onInputChange: PropTypes.func.isRequired,
  onDeployClick: PropTypes.func.isRequired,
};
