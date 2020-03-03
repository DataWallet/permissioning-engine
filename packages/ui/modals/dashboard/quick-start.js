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

export default function AdminSetup({onDismiss, onTakeTour}) {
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
          Follow our guide to complete your setup
        </Text>
        <Text margin={{bottom: 'small'}} weight={500}>
          It normally takes 10 minutes or less.
        </Text>
        <Text size="small" weight={500}>
          If you leave before you finish, you can start at where you left off.
        </Text>
      </Box>
      <Box pad="medium">
        <Button
          pad={{horizontal: 'small'}}
          primary
          label={<Text color="light-1">Quick start admin setup.</Text>}
          onClick={onTakeTour}
        />
      </Box>
    </StyledLayer>
  );
}

AdminSetup.propTypes = {
  onDismiss: PropTypes.func.isRequired,
  onTakeTour: PropTypes.func.isRequired,
};
