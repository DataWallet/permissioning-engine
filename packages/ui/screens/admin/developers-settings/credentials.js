import React from 'react';
import {Box} from 'grommet';
import {shape} from 'prop-types';

// eslint-disable-next-line no-unused-vars
function Credentials({company}) {
  return (
    <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
      <Box direction="row" justify="between">
        <Box>TODO: keyz</Box>
      </Box>
    </Box>
  );
}

Credentials.defaultProps = {
  company: null,
};

Credentials.propTypes = {
  company: shape({}),
};

export default Credentials;
