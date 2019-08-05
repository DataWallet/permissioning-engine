import React from 'react';
import {Box, Text, Button} from 'grommet';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const TextBox = styled(Box)`
  max-width: 80%;
`;

const PermissionRequest = ({
  title,
  heading,
  requestedAt,
  status,
  statusIcon,
}) => {
  return (
    <Box width="100vw">
      <Box
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'large', vertical: 'small'}}
      >
        <Text weight="bold" size="medium">
          {' '}
          {title}{' '}
        </Text>
      </Box>
      <Box direction="row">
        <Box flex={{grow: 1}} pad={{vertical: 'medium', horizontal: 'large'}}>
          <TextBox margin={{bottom: 'small'}}>
            <Text size="xlarge">{heading}</Text>
          </TextBox>
          <TextBox>
            <Text size="small" color="dark-2">
              Requested {requestedAt}
            </Text>
            <Text size="small" color="dark-2">
              {status}
            </Text>
          </TextBox>
        </Box>
        {statusIcon && (
          <Box pad={{vertical: 'medium', horizontal: 'large'}}>
            <Button plain color="primary">
              {statusIcon}
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};

PermissionRequest.defaultProps = {
  statusIcon: null,
};

PermissionRequest.propTypes = {
  title: PropTypes.string.isRequired,
  heading: PropTypes.string.isRequired,
  requestedAt: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  statusIcon: PropTypes.node,
};

export default PermissionRequest;
