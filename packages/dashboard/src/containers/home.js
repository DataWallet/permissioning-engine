import React from 'react';
import {Box, Heading} from 'grommet';
import {FormattedMessage} from 'react-intl';

export default function Home() {
  return (
    <Box pad="medium">
      <FormattedMessage id="app.title">
        {text => <Heading>{text}</Heading>}
      </FormattedMessage>
    </Box>
  );
}
