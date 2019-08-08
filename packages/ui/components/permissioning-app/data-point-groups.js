import React from 'react';
import {Box, Button, CheckBox, Text} from 'grommet';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import FormattedText from '../formatted-text';

const TextBox = styled(Box)`
  max-width: 70%;
`;

const DataPointGroups = ({
  dataPointGroups,
  onChange,
  onDeleteSelected,
  onDownloadSelected,
}) => {
  const allSelected = dataPointGroups.every(x => x.selected);
  const selectedIds = dataPointGroups.filter(x => x.selected).map(x => x.id);
  return (
    <Box flex={{grow: 1}}>
      <Box
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'large', bottom: 'medium'}}
        direction="row"
        justify="end"
        background="light-1"
      >
        <Box>
          <Button
            plain
            onClick={() => onChange(dataPointGroups.map(x => x.id))}
            label={
              <FormattedText
                id={
                  allSelected
                    ? 'data-point-group.deselect'
                    : 'data-point-group.select'
                }
                defaultMessage={allSelected ? 'Deselect All' : 'Select All'}
                color="primary"
              />
            }
          />
        </Box>
      </Box>
      {dataPointGroups.map(dataPointGroup => (
        <Box
          direction="row"
          pad={{horizontal: 'large', vertical: 'small'}}
          border={{side: 'bottom', color: 'light-2'}}
          key={dataPointGroup.heading}
        >
          <Box>
            <TextBox
              margin={{vertical: 'small'}}
              pad={{bottom: 'small', top: 'medium'}}
              flex={{grow: 3}}
            >
              <Text size="xlarge" weight="bold" margin={{bottom: 'small'}}>
                {dataPointGroup.name}
              </Text>
              <Text color="dark-2">{dataPointGroup.description}</Text>
            </TextBox>
          </Box>
          <Box flex={{grow: 1}} pad={{top: 'large'}}>
            <CheckBox
              checked={dataPointGroup.selected}
              onChange={() => onChange([dataPointGroup.id])}
            />
          </Box>
        </Box>
      ))}
      <Box
        pad={{horizontal: 'large', top: 'medium', bottom: 'medium'}}
        direction="row"
        justify="end"
      >
        <Box
          border={{color: 'dark-2'}}
          round="small"
          width="small"
          justify="center"
          margin={{right: 'small'}}
        >
          <Button
            label={
              <FormattedText
                id="data-point-group.delete-btn"
                defaultMessage="Delete selected"
                color="dark-2"
              />
            }
            onClick={() => onDeleteSelected(selectedIds)}
          />
        </Box>
        <Box background="primary" round="small" height="3em" justify="center">
          <Button
            size="small"
            label={
              <FormattedText
                id="data-point-group.download-btn"
                defaultMessage="Download selected"
                color="light-1"
              />
            }
            onClick={() => onDownloadSelected(selectedIds)}
          />
        </Box>
      </Box>
    </Box>
  );
};

DataPointGroups.propTypes = {
  onChange: PropTypes.func.isRequired,
  onDownloadSelected: PropTypes.func.isRequired,
  onDeleteSelected: PropTypes.func.isRequired,
  dataPointGroups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      heading: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      selected: PropTypes.bool.isRequired,
    }),
  ).isRequired,
};

export default DataPointGroups;
