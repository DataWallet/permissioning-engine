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

export default function TourEnded({onDismiss}) {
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
          Your admin setup is now completed.
        </Text>

        <Text weight={500}>
          You can now copy the snippet and put it in your website.
        </Text>
      </Box>
      <Box pad="medium">
        <Button
          pad={{horizontal: 'small'}}
          primary
          label={<Text color="light-1">Start using your Admin console</Text>}
          onClick={onDismiss}
        />
      </Box>
    </StyledLayer>
  );
}

TourEnded.propTypes = {
  onDismiss: PropTypes.func.isRequired,
};
