import React from 'react';
import {Box, Text} from 'grommet';
import {FormNext} from 'grommet-icons';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const TextBox = styled(Box)`
  max-width: 70%;
`;

const BorderBox = styled(Box)`
  &:last-child {
    border: none;
  }
`;

const PermissionCategory = ({name, description}) => {
  return (
    <BorderBox
      background="white"
      pad={{horizontal: 'large', vertical: 'medium'}}
      flex={{grow: 1}}
      direction="row"
      border={{side: 'bottom', color: 'light-2'}}
    >
      <Box>
        <TextBox margin={{vertical: 'small'}}>
          <Text size="large" weight="bold">
            {name}
          </Text>
        </TextBox>
        <TextBox>
          <Text color="dark-2">{description}</Text>
        </TextBox>
      </Box>
      <Box pad={{top: 'small'}}>
        <FormNext color="primary" />
      </Box>
    </BorderBox>
  );
};

PermissionCategory.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};

export default PermissionCategory;
