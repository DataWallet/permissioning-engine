import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import PopoverMenu from '../../../components/popover-menu';

export default function DataBox({
  title,
  description,
  onEditClick,
  onDeleteClick,
}) {
  return (
    <Box pad={{horizontal: 'large', vertical: 'medium', top: 'large'}}>
      <Box direction="row" justify="between">
        <Text margin={{bottom: 'small'}} size="large" weight={500}>
          {title}
        </Text>
        <PopoverMenu onEditClick={onEditClick} onDeleteClick={onDeleteClick} />
      </Box>
      <Box width="80%">
        <Text color="dark-2" weight={400} margin={{bottom: 'small'}}>
          {description}
        </Text>
      </Box>
    </Box>
  );
}

DataBox.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
};
