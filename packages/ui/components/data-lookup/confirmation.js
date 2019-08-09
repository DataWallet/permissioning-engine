import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Checkmark, Close} from 'grommet-icons';

const Checked = ({checked}) => (
  <Box
    background={checked ? 'primary' : 'transparent'}
    width="32px"
    height="32px"
    round="50%"
    align="center"
    justify="center"
  >
    {checked && <Checkmark size="small" color="white" />}
  </Box>
);

Checked.propTypes = {
  checked: PropTypes.bool.isRequired,
};

export const EmailConfirmation = ({email, confirmed, primary}) => (
  <Box
    direction="row"
    align="center"
    justify="between"
    background={confirmed ? '#e5b3401a' : 'transparent'}
    pad={{vertical: 'medium', horizontal: 'large'}}
    border={{side: 'top', color: 'dark-4'}}
  >
    <Box direction="row" align="center" height="40px">
      <Checked checked={confirmed} />
      <Text margin={{left: 'medium'}}>{email}</Text>
    </Box>
    {primary && <Text color="primary">Primary</Text>}
    {!confirmed && (
      <Box direction="row" align="center">
        <Box
          width="90px"
          height="40px"
          background="light-2"
          justify="center"
          align="center"
          round="10px"
          margin={{right: 'small'}}
          style={{cursor: 'pointer'}}
        >
          Resend
        </Box>
        <Box
          border={{color: 'light-2'}}
          width="40px"
          height="40px"
          round="10px"
          align="center"
          justify="center"
          style={{cursor: 'pointer'}}
        >
          <Close size="medium" color="light-2" />
        </Box>
      </Box>
    )}
  </Box>
);

EmailConfirmation.propTypes = {
  email: PropTypes.string.isRequired,
  confirmed: PropTypes.bool.isRequired,
  primary: PropTypes.bool.isRequired,
};

export const PhoneConfirmation = ({phone, confirmed}) => (
  <Box
    direction="row"
    align="center"
    justify="between"
    background={confirmed ? '#e5b3401a' : 'transparent'}
    pad={{vertical: 'medium', horizontal: 'large'}}
    border={{side: 'top', color: 'dark-4'}}
  >
    <Box direction="row" align="center" height="40px">
      <Checked checked={confirmed} />
      <Text margin={{left: 'medium'}}>{phone}</Text>
    </Box>
    {!confirmed && (
      <Box direction="row" align="center">
        <Box
          width="90px"
          height="40px"
          background="primary"
          justify="center"
          align="center"
          round="10px"
          margin={{right: 'small'}}
          style={{cursor: 'pointer'}}
        >
          Confirm
        </Box>
        <Box
          border={{color: 'light-2'}}
          width="40px"
          height="40px"
          round="10px"
          align="center"
          justify="center"
          style={{cursor: 'pointer'}}
        >
          <Close size="medium" color="light-2" />
        </Box>
      </Box>
    )}
  </Box>
);

PhoneConfirmation.propTypes = {
  phone: PropTypes.string.isRequired,
  confirmed: PropTypes.bool.isRequired,
};
