import React from 'react';
import {Box, Text} from 'grommet';
import {Clear, StatusGood} from 'grommet-icons';
import PropTypes from 'prop-types';

const PermissionHistoryItem = ({name, selected}) => {
  return (
    <Box direction="row" justify="between">
      <Box margin={{vertical: 'small'}}>
        <Text color={selected ? 'dark-2' : 'secondary'}>{name}</Text>
      </Box>
      <Box>{selected ? <StatusGood color="primary" /> : <Clear />}</Box>
    </Box>
  );
};

PermissionHistoryItem.propTypes = {
  name: PropTypes.string.isRequired,
  selected: PropTypes.bool.isRequired,
};

export default PermissionHistoryItem;
