import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';

export default function ReviewAccountData({last4, bankName}) {
  return (
    <Box gap="small">
      <Text>
        <Text>Account number: </Text>
        <Text weight="500">xxxx xxxx xxxx {last4}</Text>
      </Text>
      <Text>
        <Text>Organization: </Text>
        <Text weight="500">{bankName}</Text>
      </Text>
    </Box>
  );
}

ReviewAccountData.propTypes = {
  last4: PropTypes.string.isRequired,
  bankName: PropTypes.string.isRequired,
};
