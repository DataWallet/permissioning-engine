import React, {useState, useRef, useEffect} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import * as R from 'ramda';
import isMobilePhone from 'validator/lib/isMobilePhone';
import isEmail from 'validator/lib/isEmail';
import ReCAPTCHA from 'react-google-recaptcha';

import Header from '../../components/data-lookup/header';
import EmailForm from '../../components/data-lookup/email-form';
import PhoneForm from '../../components/data-lookup/phone-form';
import AddressForm from '../../components/data-lookup/address-form';
import IdentityForm from '../../components/data-lookup/identity-form';
import RectifyForm from '../../components/data-lookup/rectify-form';
import FormattedText from '../../components/formatted-text';
import AsyncButton from '../../components/async-button';

function checkErrors(list, validate) {
  return list.map(value => validate(value));
}

function hasErrors(errors) {
  if (typeof errors !== 'object') {
    return Boolean(errors);
  }

  return R.values(errors).some(Boolean);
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
  const hasNothing = R.values(address).every(v => !v);

  return hasEverything || hasNothing ? null : 'Address is missing fields';
}

const RequestForm = ({
  privacyUrl,
  requestType,
  emails: initialEmails,
  phones: initialPhones,
  addresses: initialAddresses,
  identity: initialIdentity,
  rectify: initialRectify,
  submitting,
  onSubmit,
  submitError,
  modules,
  requiredIdentityPieces,
  recaptchaSiteKey,
}) => {
  const [formEmails, setEmails] = useState(initialEmails);
  const [formPhones, setPhones] = useState(initialPhones);
  const [addresses, setAddresses] = useState(initialAddresses);
  const [identity, setIdentity] = useState(initialIdentity);
  const [rectify, setRectify] = useState(initialRectify);

  const identityLength = identity.firstName && identity.lastName ? 1 : 0;
  const rectifyLength = rectify ? 1 : 0;
  const incomplete =
    formEmails.length +
      formPhones.length +
      addresses.length +
      identityLength +
      rectifyLength <
    requiredIdentityPieces;

  const [errors, setErrors] = useState({
    emails: [],
    phones: [],
    addresses: [],
    identity: {
      firstName: null,
      lastName: null,
    },
    rectify: null,
  });

  const [disableSubmitButton, setDisableSubmitButton] = useState(submitting);

  useEffect(() => {
    setDisableSubmitButton(submitting || incomplete);
  }, [submitting, incomplete]);

  const emailRef = useRef();
  const phoneRef = useRef();
  const addressRef = useRef();
  const identityRef = useRef();
  const rectifyRef = useRef();
  const recaptchaRef = useRef();

  function onCaptchaResponse(captchaResponse) {
    onSubmit({
      emails: formEmails.filter(Boolean),
      phones: formPhones.filter(Boolean),
      addresses: addresses.filter(isAddress),
      identity,
      rectify,
      captchaResponse,
    });
  }

  useEffect(() => {
    if (submitError) {
      recaptchaRef.current.reset();
    }
  }, [submitError]);

  function submit() {
    const currentErrors = {
      emails: checkErrors(formEmails, validateEmail),
      phones: checkErrors(formPhones, validatePhone),
      addresses: checkErrors(addresses, validateAddress),
      identity: {
        firstName: null,
        lastName: null,
      },
      rectify: null,
    };

    let scrolling = false;
    if (modules.includes('email')) {
      currentErrors.emails[0] = !formEmails[0]
        ? 'Primary email is required'
        : currentErrors.emails[0];

      if (
        !scrolling &&
        currentErrors.emails.some(Boolean) &&
        emailRef.current
      ) {
        emailRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest',
        });
        scrolling = true;
      }
    }

    if (modules.includes('phone')) {
      currentErrors.phones[0] = !formPhones[0]
        ? 'At least one phone number is required'
        : currentErrors.phones[0];

      if (
        !scrolling &&
        currentErrors.phones.some(Boolean) &&
        phoneRef.current
      ) {
        phoneRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest',
        });
        scrolling = true;
      }
    }

    if (modules.includes('address')) {
      if (
        !scrolling &&
        currentErrors.addresses.some(Boolean) &&
        addressRef.current
      ) {
        addressRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest',
        });
        scrolling = true;
      }
    }

    if (modules.includes('identity')) {
      currentErrors.identity.firstName = !identity.firstName
        ? 'Your first name is required'
        : null;
      currentErrors.identity.lastName = !identity.lastName
        ? 'Your last name is required'
        : null;

      if (
        !scrolling &&
        (currentErrors.identity.firstName || currentErrors.identity.lastName) &&
        identityRef.current
      ) {
        identityRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest',
        });
        scrolling = true;
      }
    }

    if (modules.includes('rectify')) {
      currentErrors.rectify = !rectify
        ? 'You must specify the rectifications you wish to apply to your personal information'
        : null;

      if (!scrolling && currentErrors.rectify && rectifyRef.current) {
        rectifyRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest',
        });
        scrolling = true;
      }
    }

    setErrors(currentErrors);

    if (!R.values(currentErrors).some(hasErrors)) {
      setDisableSubmitButton(true);
      recaptchaRef.current.execute();
    }
  }

  return (
    <Box
      width="606px"
      alignSelf="center"
      pad={{top: '96px', horizontal: 'large'}}
    >
      <Header requestType={requestType} privacyUrl={privacyUrl} />

      {modules.includes('email') && (
        <EmailForm
          emails={formEmails}
          errors={submitError ? [submitError] : errors.emails}
          setEmails={setEmails}
          ref={emailRef}
        />
      )}

      {modules.includes('phone') && (
        <PhoneForm
          phones={formPhones}
          errors={errors.phones}
          setPhones={setPhones}
          ref={phoneRef}
        />
      )}

      {modules.includes('address') && (
        <AddressForm
          addresses={addresses}
          errors={errors.addresses}
          setAddresses={setAddresses}
          ref={addressRef}
        />
      )}

      {modules.includes('identity') && (
        <IdentityForm
          identity={identity}
          errors={errors.identity}
          setIdentity={setIdentity}
          ref={identityRef}
        />
      )}

      {modules.includes('rectify') && (
        <RectifyForm
          rectify={rectify}
          error={errors.rectify}
          setRectify={setRectify}
          ref={rectifyRef}
        />
      )}

      <ReCAPTCHA
        onChange={onCaptchaResponse}
        ref={recaptchaRef}
        sitekey={recaptchaSiteKey}
        badge="bottomleft"
        size="invisible"
      />

      <AsyncButton
        primary
        pending={submitting}
        color="white"
        disabled={disableSubmitButton}
        onClick={submit}
        margin={{bottom: 'large'}}
        height="4em"
        label={<FormattedText id="request.btn.continue" color="white" />}
      />
    </Box>
  );
};

RequestForm.propTypes = {
  ...Header.PropTypes,
  emails: PropTypes.arrayOf(PropTypes.string),
  phones: PropTypes.arrayOf(PropTypes.string),
  submitting: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired,
  submitError: PropTypes.string,
  modules: PropTypes.arrayOf(
    PropTypes.oneOf(['email', 'phone', 'address', 'identity']),
  ).isRequired,
  requiredIdentityPieces: PropTypes.number.isRequired,
  identity: PropTypes.shape({
    firstName: PropTypes.string,
    middleNames: PropTypes.string,
    lastName: PropTypes.string,
  }),
  addresses: PropTypes.arrayOf(PropTypes.object),
  rectify: PropTypes.string,
  recaptchaSiteKey: PropTypes.string.isRequired,
};

RequestForm.defaultProps = {
  emails: [''],
  phones: [''],
  identity: {
    firstName: '',
    middleNames: '',
    lastName: '',
  },
  addresses: [{}],
  rectify: '',
  submitError: null,
};

export default RequestForm;
