import React from 'react';
import {Box, Paragraph, Heading} from 'grommet';

const Wait = () => {
  return (
    <Box justify="center" align="center">
      <Heading>Your data has been requested!</Heading>

      <Paragraph>We will begin gathering your information shortly.</Paragraph>
      <Paragraph>You will be notified as soon as it is ready!</Paragraph>
    </Box>
  );
};

export default Wait;
