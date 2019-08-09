import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Add as AddIcon} from 'grommet-icons';

const Add = ({label, ...props}) => (
  <Box direction="row" align="center" style={{cursor: 'pointer'}} {...props}>
    <Box
      round="50%"
      width="24px"
      height="24px"
      align="center"
      justify="center"
      background="primary"
      pad="xsmall"
      margin={{right: 'small'}}
    >
      <AddIcon size="small" color="white" />
    </Box>
    <Text color="dark-1">{label}</Text>
  </Box>
);

Add.propTypes = {
  label: PropTypes.string.isRequired,
};

export default Add;
