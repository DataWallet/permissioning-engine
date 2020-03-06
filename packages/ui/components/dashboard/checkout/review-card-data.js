import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';

export default function ReviewCardData({
  cardHolderName,
  lastFourDigits,
  expirationMonth,
  expirationYear,
}) {
  return (
    <Box gap="small">
      <Text>
        <Text>Card Holder Name: </Text>
        <Text weight={500}>{cardHolderName}</Text>
      </Text>
      <Text>
        <Text>Card number: </Text>
        <Text weight={500}>xxxx xxxx xxxx {lastFourDigits}</Text>
      </Text>
      <Text>
        <Text>Expires: </Text>
        <Text weight={500}>
          {expirationMonth < 10 ? `0${expirationMonth}` : expirationMonth}/
          {expirationYear}
        </Text>
      </Text>
    </Box>
  );
}

ReviewCardData.propTypes = {
  cardHolderName: PropTypes.string.isRequired,
  lastFourDigits: PropTypes.string.isRequired,
  expirationMonth: PropTypes.number.isRequired,
  expirationYear: PropTypes.number.isRequired,
};
