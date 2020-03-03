import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import Button from '../../../components/button';

export default function Filters({onFilterChange, selectedFilter, filters}) {
  return (
    <Box direction="row">
      {filters.map(filter => (
        <Button
          key={filter.label}
          pad={{horizontal: 'small'}}
          onClick={() => onFilterChange(filter)}
          plain
          label={
            <Text
              color={
                selectedFilter.label === filter.label ? 'primary' : 'dark-2'
              }
            >
              {filter.label}
            </Text>
          }
        />
      ))}
    </Box>
  );
}

const filterShape = {
  label: PropTypes.string,
  value: PropTypes.number,
};
Filters.propTypes = {
  onFilterChange: PropTypes.func.isRequired,
  selectedFilter: PropTypes.shape(filterShape).isRequired,
  filters: PropTypes.arrayOf(PropTypes.shape(filterShape)).isRequired,
};
