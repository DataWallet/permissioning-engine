import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';

import Back from '../../components/back';
import Button from '../../components/button';
import Header from '../../components/request/header';
import EmailForm from '../../components/request/email-form';
import PhoneForm from '../../components/request/phone-form';

const RequestForm = ({onSubmit}) => {
  const [emails, setEmails] = useState(['']);
  const [phones, setPhones] = useState(['']);

  function submit() {
    onSubmit({});
  }

  return (
    <Box width="606px" alignSelf="center">
      <Back url="/" />
      <Header />
      <EmailForm emails={emails} setEmails={setEmails} />
      <PhoneForm phones={phones} setPhones={setPhones} />
      <Button onClick={submit} width={null} margin={{bottom: 'large'}}>
        Continue
      </Button>
    </Box>
  );
};

RequestForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default RequestForm;
