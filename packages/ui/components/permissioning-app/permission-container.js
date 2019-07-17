import React from 'react';
import {Box, Heading, Text} from 'grommet';
import {FormUp, FormDown} from 'grommet-icons';
import PropTypes from 'prop-types';
import Button from '../button';
import PermissionItem from './permission-item';
import Squircle from '../squircle';

const PermissionContainer = ({
 render 
}) => {
  return (
    <Box
      background="white"
      round="medium"
      pad={{vertical: 'medium'}}
    >
        {render()}
    </Box>
  );
};

PermissionContainer.propTypes = {
};


export default PermissionContainer;
