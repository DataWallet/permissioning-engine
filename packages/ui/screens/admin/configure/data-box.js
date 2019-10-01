import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Draggable} from 'react-beautiful-dnd';
import PopoverMenu from '../../../components/popover-menu';

export default function DataBox({
  id,
  title,
  name,
  description,
  index,
  onEditClick,
  onDeleteClick,
}) {
  if (!id) return <></>; // need this because react-beautiful-dnd crashes if id is not set
  return (
    <Draggable key={id} draggableId={id} index={index}>
      {(provided, {isDragging}) => (
        <Box
          pad={{horizontal: 'large', vertical: 'medium', top: 'large'}}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          background="light-1"
          elevation={isDragging ? 'small' : 'none'}
          round="22px"
        >
          <Box direction="row" justify="between">
            <Text margin={{bottom: 'small'}} size="large" weight={500}>
              {title || name}
            </Text>
            <PopoverMenu
              onEditClick={onEditClick}
              onDeleteClick={onDeleteClick}
            />
          </Box>
          <Box width="80%">
            <Text color="dark-2" weight={400} margin={{bottom: 'small'}}>
              {description}
            </Text>
          </Box>
        </Box>
      )}
    </Draggable>
  );
}

DataBox.propTypes = {
  index: PropTypes.number.isRequired,
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
};
