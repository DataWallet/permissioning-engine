import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';

export default function ReviewAccountData({last4, bankName}) {
  return (
    <Box>
      <Text>Bank Number: xxxx xxxx xxxx {last4}</Text>
      <Text>Bank Name: {bankName}</Text>
    </Box>
  );
}

ReviewAccountData.propTypes = {
  last4: PropTypes.string.isRequired,
  bankName: PropTypes.string.isRequired,
};
