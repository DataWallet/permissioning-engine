import React, {useState, useRef} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import isMobilePhone from 'validator/lib/isMobilePhone';
import isEmail from 'validator/lib/isEmail';
import ReCAPTCHA from 'react-google-recaptcha';

import Button from '../../components/button';
import Header from '../../components/data-lookup/header';
import EmailForm from '../../components/data-lookup/email-form';
import PhoneForm from '../../components/data-lookup/phone-form';
// import AddressForm from '../../components/data-lookup/address-form';
import IdentityForm from '../../components/data-lookup/identity-form';
import FormattedText from '../../components/formatted-text';

function checkErrors(list, validate) {
  return list.map(value => validate(value));
}

function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}

function isAddress(address) {
  return (
    Boolean(address.line1) && Boolean(address.state) && Boolean(address.zip)
  );
}

function validateEmail(email) {
  return !email || isEmail(email)
    ? null
    : 'Please use this Email format: name@example.com';
}

function validatePhone(phone) {
  const trimmedPhone = phone && phone.replace(/\s/g, '');
  return !trimmedPhone || isMobilePhone(trimmedPhone, 'any', {strictMode: true})
    ? null
    : 'Please include “+”, your country code (1 for US numbers), and then all digits with or without spaces.';
}

function validateAddress(address) {
  const hasEverything = isAddress(address);
  const hasNothing = Object.values(address).every(v => !v);

  return hasEverything || hasNothing ? null : 'Address is missing fields';
}

const RequestForm = ({
  emails,
  phones,
  submitting,
  onSubmit,
  submitError,
  recaptchaSiteKey,
}) => {
  const [formEmails, setEmails] = useState(emails);
  const [formPhones, setPhones] = useState(phones);
  const [addresses, setAddresses] = useState([{}]); // eslint-disable-line
  const [identity, setIdentity] = useState({
    firstName: '',
    middleNames: '',
    lastName: '',
  });

  const [errors, setErrors] = useState({
    emails: [],
    phones: [],
    addresses: [],
    identity: {
      firstName: null,
      lastName: null,
    },
  });

  const [disableSubmitButton, setDisableSubmitButton] = useState(submitting);

  const emailRef = useRef();
  const phoneRef = useRef();
  // const addressRef = useRef();
  const identityRef = useRef();
  const recaptchaRef = useRef();

  function onCaptchaResponse(captchaResponse) {
    setDisableSubmitButton(false);
    onSubmit({
      emails: formEmails.filter(Boolean),
      phones: formPhones.filter(Boolean),
      addresses: addresses.filter(isAddress),
      identity,
      captchaResponse,
    });
  }

  function submit() {
    const currentErrors = {
      emails: checkErrors(formEmails, validateEmail),
      phones: checkErrors(formPhones, validatePhone),
      addresses: checkErrors(addresses, validateAddress),
      identity: {
        firstName: !identity.firstName ? 'Your first name is required' : null,
        lastName: !identity.lastName ? 'Your last name is required' : null,
      },
    };

    currentErrors.emails[0] = !formEmails[0]
      ? 'Primary email is required'
      : currentErrors.emails[0];

    currentErrors.phones[0] = !formPhones[0]
      ? 'At least one phone number is required'
      : currentErrors.phones[0];

    if (currentErrors.emails.some(Boolean) && emailRef.current) {
      emailRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
      });
    } else if (currentErrors.phones.some(Boolean) && phoneRef.current) {
      phoneRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
      });
      // } else if (currentErrors.address.some(Boolean) && addressRef.current) {
      //   addressRef.current.scrollIntoView({
      //     behavior: 'smooth',
      //     block: 'start',
      //     inline: 'nearest',
      //   });
    } else if (
      currentErrors.identity.firstName ||
      (currentErrors.identity.lastName && identityRef.current)
    ) {
      identityRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
      });
    }

    setErrors(currentErrors);

    if (!Object.values(currentErrors).some(hasErrors)) {
      setDisableSubmitButton(true);
      recaptchaRef.current.execute();
    }
  }

  return (
    <Box width="606px" alignSelf="center" pad={{horizontal: 'large'}}>
      <Header />

      <EmailForm
        emails={formEmails}
        errors={submitError ? [submitError] : errors.emails}
        setEmails={setEmails}
        ref={emailRef}
      />

      <PhoneForm
        phones={formPhones}
        errors={errors.phones}
        setPhones={setPhones}
        ref={phoneRef}
      />

      {/* <AddressForm
        addresses={addresses}
        errors={errors.addresses}
        setAddresses={setAddresses}
        ref={addressRef}
      /> */}

      <IdentityForm
        identity={identity}
        errors={errors.identity}
        setIdentity={setIdentity}
        ref={identityRef}
      />

      <ReCAPTCHA
        onChange={onCaptchaResponse}
        ref={recaptchaRef}
        sitekey={recaptchaSiteKey}
        size="invisible"
      />

      <Button
        primary
        disabled={disableSubmitButton}
        onClick={submit}
        margin={{bottom: 'large'}}
        height="4em"
        label={<FormattedText id="request.btn.continue" color="light-1" />}
      />
    </Box>
  );
};

RequestForm.propTypes = {
  emails: PropTypes.arrayOf(PropTypes.string),
  phones: PropTypes.arrayOf(PropTypes.string),
  submitting: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
  submitError: PropTypes.string,
  recaptchaSiteKey: PropTypes.string.isRequired,
};

RequestForm.defaultProps = {
  emails: [''],
  phones: [''],
  submitError: null,
};

export default RequestForm;
