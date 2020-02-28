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

export default function TourEnded({onDismiss, text, description}) {
  return (
    <StyledLayer
      margin={{
        top: 'xlarge',
      }}
      position="top"
      onEsc={onDismiss}
      onClickOutside={onDismiss}
    >
      <Box
        pad={{vertical: 'large', horizontal: 'large'}}
        align="center"
        gap="small"
      >
        <Text size="large" weight={500}>
          {text}
        </Text>
        <Text>{description}</Text>
      </Box>
      <Box pad="medium">
        <Button
          pad={{horizontal: 'small'}}
          primary
          label={<Text color="light-1">End tutorial</Text>}
          onClick={onDismiss}
        />
      </Box>
    </StyledLayer>
  );
}

TourEnded.defaultProps = {
  text:
    'Once your Admin Console setup is completed and deployed, your DSR webform will be ready for consumers to use.',
  description:
    'You can give consumers access to your webform by copying the links and snippet and putting it on your website.',
};
TourEnded.propTypes = {
  onDismiss: PropTypes.func.isRequired,
  text: PropTypes.string,
  description: PropTypes.string,
};
