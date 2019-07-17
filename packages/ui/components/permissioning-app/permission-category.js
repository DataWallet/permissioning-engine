import React from 'react';
import {Box, Heading, Text} from 'grommet';
import {FormNext} from 'grommet-icons';
import PropTypes from 'prop-types';
import Button from '../button';
import PermissionItem from './permission-item';
import Squircle from '../squircle';
import styled from 'styled-components';

const TextBox = styled(Box)`
max-width: 70%;
`;

const PermissionCategory = ({
  name,
  description,
  border
}) => {
  return (
    <Box
      background="white"
      pad={{horizontal: 'large', vertical: 'medium'}}
      flex={{grow: 1}}
      direction="row"
      border={border || {side:"bottom", color:"light-2"}}
    >
        <Box>
          <TextBox margin={{vertical: 'small'}}>
            <Text size="large" weight="bold">{name}</Text>
          </TextBox>
          <TextBox>
            <Text color="dark-2">{description}</Text>
          </TextBox>
        </Box>
        <Box pad={{top: 'small'}}>
          <FormNext color="primary" />
        </Box>

    </Box>
  );
};

PermissionCategory.propTypes = {
  categoryName: PropTypes.string.isRequired,
  categoryDescription: PropTypes.string.isRequired,
  categoryShortDescription: PropTypes.string.isRequired,
  categoryIcon: PropTypes.node.isRequired,
  expand: PropTypes.func.isRequired,
  expanded: PropTypes.bool.isRequired,
  handleToggleChange: PropTypes.func.isRequired,
  permissionItems: PropTypes.arrayOf(PropTypes.shape(PermissionItem.propTypes))
    .isRequired,
  selected: PropTypes.bool.isRequired,
  id: PropTypes.number.isRequired,
};


export default PermissionCategory;
