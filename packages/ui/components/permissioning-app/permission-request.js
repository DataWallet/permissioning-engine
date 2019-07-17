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

const PermissionRequest = ({
  title, 
  heading,
  requestedAt,
  status,
  statusIcon
}) => {
  return (
    <Box
      background="white"
      pad={{horizontal: 'large', vertical: 'medium'}}
      flex={{grow: 1}}
    >
        <Box border={{side: "bottom", color: "light-2"}} pad={{bottom: "small"}}>
          <Text weight="bold" size="large"> {title} </Text>
        </Box>
        <Box direction="row">
          <Box flex={{grow: 1}}>
            <TextBox margin={{vertical: 'small'}} pad={{bottom: "small", top: "medium"}}>
              <Text size="xxlarge" weight="bold">{heading}</Text>
            </TextBox>
            <TextBox>
              <Text margin={{vertical: "xsmall"}} color="dark-2">
                Requested {requestedAt}
              </Text>
              <Text color="dark-2">
                {status}
              </Text>
            </TextBox>
          </Box>
          <Box pad={{top: 'large'}}>
            {statusIcon}
          </Box>
        </Box>

    </Box>
  );
};

PermissionRequest.propTypes = {
};


export default PermissionRequest;
