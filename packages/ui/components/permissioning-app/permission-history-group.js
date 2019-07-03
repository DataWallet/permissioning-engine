import React from 'react';
import {Box, Text} from 'grommet';
import PropTypes from 'prop-types';
import PermissionHistoryItem from './permission-history-item';

const PermissionHistoryGroup = ({changeDate, history}) => {
  return (
    <Box
      background="white"
      pad={{horizontal: 'small', bottom: 'large'}}
      justify="between"
      border={{side: 'bottom', color: 'light-2'}}
    >
      <Box margin={{vertical: 'medium', top: 'large'}}>
        <Text size="small" color="secondary">
          Changed on {changeDate}
        </Text>
      </Box>
      <Box>
        {history.map(({name, selected}) => (
          <PermissionHistoryItem name={name} selected={selected} />
        ))}
      </Box>
    </Box>
  );
};

PermissionHistoryGroup.propTypes = {
  history: PropTypes.arrayOf(
    PropTypes.shape({name: PropTypes.string, selected: PropTypes.bool}),
  ).isRequired,
  changeDate: PropTypes.string.isRequired,
};

export default PermissionHistoryGroup;
