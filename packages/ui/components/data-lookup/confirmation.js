import React, {useState} from 'react';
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
    border={{size: checked ? '0' : '2px', color: 'dark-4'}}
  >
    {checked && <Checkmark size="small" color="white" />}
  </Box>
);

Checked.propTypes = {
  checked: PropTypes.bool.isRequired,
};

const Row = ({confirmed, ...props}) => (
  <Box
    direction="row"
    align="center"
    justify="between"
    background={confirmed ? '#e5b3401a' : 'transparent'}
    pad={{vertical: 'medium', horizontal: 'large'}}
    border={{side: 'top', color: 'dark-4'}}
    {...props}
  />
);

Row.propTypes = {
  confirmed: PropTypes.bool.isRequired,
};

const Remove = props => (
  <Box
    border={{color: 'dark-4', size: '2px'}}
    width="32px"
    height="32px"
    round="10px"
    align="center"
    justify="center"
    style={{cursor: 'pointer'}}
    {...props}
  >
    <Close size="16px" color="dark-4" />
  </Box>
);

const ConfirmButton = ({isSent, ...props}) => (
  <Box
    background={isSent ? 'dark-4' : 'primary'}
    width="90px"
    height="32px"
    justify="center"
    align="center"
    round="10px"
    margin={{right: 'small'}}
    style={{cursor: 'pointer'}}
    {...props}
  >
    {isSent ? 'Resend' : 'Confirm'}
  </Box>
);

ConfirmButton.propTypes = {
  isSent: PropTypes.bool,
};

ConfirmButton.defaultProps = {
  isSent: false,
};

export const EmailConfirmation = ({email, confirmed, onConfirm, onRemove}) => {
  const [isSent, setIsSent] = useState(false);

  function confirm() {
    setIsSent(true);
    onConfirm();
  }

  return (
    <Row confirmed={confirmed}>
      <Box direction="row" align="center" height="32px">
        <Checked checked={confirmed} />
        <Text margin={{left: 'medium'}}>{email}</Text>
      </Box>
      {!confirmed && (
        <Box direction="row" align="center">
          <ConfirmButton isSent={isSent} onClick={confirm} />
          <Remove onClick={onRemove} />
        </Box>
      )}
    </Row>
  );
};

EmailConfirmation.propTypes = {
  email: PropTypes.string.isRequired,
  confirmed: PropTypes.bool.isRequired,
  onConfirm: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export const PhoneConfirmation = ({phone, confirmed, onConfirm, onRemove}) => (
  <Row confirmed={confirmed}>
    <Box direction="row" align="center" height="32px">
      <Checked checked={confirmed} />
      <Text margin={{left: 'medium'}}>{phone}</Text>
    </Box>
    {!confirmed && (
      <Box direction="row" align="center">
        <ConfirmButton onClick={onConfirm} />
        <Remove onClick={onRemove} />
      </Box>
    )}
  </Row>
);

PhoneConfirmation.propTypes = {
  phone: PropTypes.string.isRequired,
  confirmed: PropTypes.bool.isRequired,
  onConfirm: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};
