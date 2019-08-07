import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import Back from '../../components/back';
import Button from '../../components/button';
import Header from '../../components/request/header';
import EmailForm from '../../components/request/email-form';
import PhoneForm from '../../components/request/phone-form';
import AddressForm from '../../components/request/address-form';

const RequestForm = ({onSubmit}) => {
  const [emails, setEmails] = useState(['']);
  const [phones, setPhones] = useState(['']);
  const [addresses, setAddresses] = useState([{}]);

  function submit() {
    onSubmit({
      emails,
      phones,
      addresses,
    });
  }

  return (
    <Box width="606px" alignSelf="center">
      <Back url="/" />

      <Header />
      <EmailForm emails={emails} setEmails={setEmails} />
      <PhoneForm phones={phones} setPhones={setPhones} />
      <AddressForm addresses={addresses} setAddresses={setAddresses} />

      <Button onClick={submit} width={null}>
        Continue
      </Button>
    </Box>
  );
};

RequestForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default RequestForm;
