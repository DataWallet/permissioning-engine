import React from 'react';
import {Box, Button, CheckBox, Text} from 'grommet';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import FormattedText from '../formatted-text';

const TextBox = styled(Box)`
  max-width: 70%;
`;

const DataPointGroup = ({dataPointGroup, onChange}) => {
  const allSelected = dataPointGroup.every(x => x.selected);
  return (
    <Box flex={{grow: 1}}>
      <Box
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'large', vertical: 'small'}}
        direction="row"
        justify="between"
      >
        <Box>
          <Text weight="bold" size="medium">
            {' '}
            Your data{' '}
          </Text>
        </Box>
        <Box>
          <Button
            plain
            onClick={() => onChange(dataPointGroup.map(x => x.id))}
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
      {dataPointGroup.map(dataPoint => (
        <Box
          direction="row"
          pad={{horizontal: 'large', vertical: 'small'}}
          border={{side: 'bottom', color: 'light-2'}}
          key={dataPoint.heading}
        >
          <Box>
            <TextBox
              margin={{vertical: 'small'}}
              pad={{bottom: 'small', top: 'medium'}}
              flex={{grow: 3}}
            >
              <Text size="xlarge" weight="bold" margin={{bottom: 'small'}}>
                {dataPoint.heading}
              </Text>
              <Text color="dark-2">{dataPoint.description}</Text>
            </TextBox>
          </Box>
          <Box flex={{grow: 1}} pad={{top: 'large'}}>
            <CheckBox
              checked={dataPoint.selected}
              onChange={() => onChange([dataPoint.id])}
            />
          </Box>
        </Box>
      ))}
      <Box
        pad={{horizontal: 'large', top: 'medium', bottom: 'small'}}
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
          />
        </Box>
      </Box>
    </Box>
  );
};

DataPointGroup.propTypes = {
  onChange: PropTypes.func.isRequired,
  dataPointGroup: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      heading: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      selected: PropTypes.bool.isRequired,
    }),
  ).isRequired,
};

export default DataPointGroup;
