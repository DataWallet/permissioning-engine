import React from 'react';
import {Box, CheckBox, Text} from 'grommet';
import PropTypes from 'prop-types';
import Squircle from '../squircle';

const PermissionItem = ({
  name,
  description,
  handleToggleChange,
  selected,
  icon,
}) => {
  return (
    <Box
      background="white"
      height="xsmall"
      pad={{horizontal: 'small'}}
      direction="row"
      justify="between"
      border={{side: 'bottom'}}
    >
      <Box direction="row" align="center">
        <Squircle
          round="medium"
          justify="center"
          align="center"
          background="dark-5"
        >
          {icon}
        </Squircle>
        <Box margin={{left: 'small'}}>
          <Text weight="bold" size="large">
            {name}
          </Text>
          <Box margin={{bottom: 'xsmall'}} />
          <Text weight={300}>{description}</Text>
        </Box>
      </Box>
      <Box direction="row" align="center">
        <CheckBox checked={selected} toggle onChange={handleToggleChange} />
      </Box>
    </Box>
  );
};

PermissionItem.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  handleToggleChange: PropTypes.func.isRequired,
  selected: PropTypes.bool.isRequired,
  icon: PropTypes.node.isRequired,
};

export default PermissionItem;
