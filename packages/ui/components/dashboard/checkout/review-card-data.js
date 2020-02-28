import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';

export default function ReviewCardData({
  lastFourDigits,
  expirationMonth,
  expirationYear,
}) {
  return (
    <Box>
      <Text>Card Number: xxxx xxxx xxxx {lastFourDigits}</Text>
      <Text>
        Expires:{' '}
        {expirationMonth < 10 ? `0${expirationMonth}` : expirationMonth}/
        {expirationYear}
      </Text>
    </Box>
  );
}

ReviewCardData.propTypes = {
  lastFourDigits: PropTypes.string.isRequired,
  expirationMonth: PropTypes.number.isRequired,
  expirationYear: PropTypes.number.isRequired,
};
