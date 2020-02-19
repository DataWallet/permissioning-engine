import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {Text, Box, Layer} from 'grommet';
import Button from '../../components/button';

const StyledLayer = styled(Layer)`
  border-radius: 18px;
  position: relative;
  max-width: 600px;
`;

export default function AdminSetup({onDismiss}) {
  return (
    <StyledLayer
      margin={{
        top: 'xlarge',
      }}
      position="top"
      onEsc={onDismiss}
      onClickOutside={onDismiss}
    >
      <Box pad={{vertical: 'large', horizontal: 'large'}} align="center">
        <Text size="large" weight={500}>
          Welcome to your Admin Console
        </Text>

        <Text weight={500}>Follow our guide to complete your setup</Text>
        <Box gap="xsmall">
          <Text weight={500}>
            It Normally takes 10 minutes or less, but feel free to leave at any
            time.
          </Text>
          <Text weight={500}>
            When you come back, the guide will start at the place where you
            left.
          </Text>
        </Box>
      </Box>
      <Box pad="medium">
        <Button
          pad={{horizontal: 'small'}}
          primary
          label={<Text color="light-1">Quick start admin setup.</Text>}
          onClick={onDismiss}
        />
      </Box>
    </StyledLayer>
  );
}

AdminSetup.propTypes = {
  onDismiss: PropTypes.func.isRequired,
};
