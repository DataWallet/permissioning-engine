import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Checkmark, Close} from 'grommet-icons';

import Button from '../button';
import FormattedText from '../formatted-text';
import {
  ONBOARDING_CONFIRMED_EMAIL,
  ONBOARDING_PENDING_EMAIL,
  ONBOARDING_CONFIRM_EMAIL,
  ONBOARDING_DELETE_EMAIL,
} from '../onboarding/no-account-steps';

const Checked = ({checked}) => (
  <Box
    background={checked ? 'primary' : 'transparent'}
    width="32px"
    height="32px"
    round="50%"
    align="center"
    justify="center"
    border={{size: checked ? '0' : '2px', color: 'dark-4'}}
    flex={{grow: 0, shrink: 0}}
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
    className={
      !confirmed
        ? ONBOARDING_PENDING_EMAIL.className
        : ONBOARDING_CONFIRMED_EMAIL.className
    }
    {...props}
  />
);

Row.propTypes = {
  confirmed: PropTypes.bool.isRequired,
};

const Remove = props => (
  <Box
    className={ONBOARDING_DELETE_EMAIL.className}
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
  <Button
    className={ONBOARDING_CONFIRM_EMAIL.className}
    {...props}
    background={isSent ? 'dark-4' : 'primary'}
    width="90px"
    height="32px"
    margin={{right: 'small'}}
    label={
      <FormattedText
        id={isSent ? 'container.btn.resend' : 'container.btn.confirm'}
        color={isSent ? 'dark-2' : 'light-1'}
      />
    }
  />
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
        <Box margin={{left: 'medium'}}>
          <Text>{email}</Text>
          {isSent && (
            <Text color="dark-2">Confirmation sent. Check your inbox.</Text>
          )}
        </Box>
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

export const AddressConfirmation = ({address}) => {
  const text = `${address.line1}, ${address.line2}, ${address.state}, ${address.zip}`;
  return (
    <Row confirmed>
      <Box direction="row" align="center" height="32px">
        <Checked checked />
        <Text margin={{left: 'medium'}} truncate>
          {text}
        </Text>
      </Box>
    </Row>
  );
};

AddressConfirmation.propTypes = {
  address: PropTypes.shape({
    line1: PropTypes.string,
    line2: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.string,
  }).isRequired,
};

export const IdentityConfirmation = ({identity}) => {
  const text = [identity.firstName, identity.middleNames, identity.lastName]
    .filter(Boolean)
    .join(' ');
  return (
    <Row confirmed>
      <Box direction="row" align="center" height="32px">
        <Checked checked />
        <Text margin={{left: 'medium'}} truncate>
          {text}
        </Text>
      </Box>
    </Row>
  );
};

IdentityConfirmation.propTypes = {
  identity: PropTypes.shape({
    firstName: PropTypes.string,
    middleNames: PropTypes.string,
    lastName: PropTypes.string,
  }).isRequired,
};
