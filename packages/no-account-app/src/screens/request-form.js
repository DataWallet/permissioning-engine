import React from 'react';
import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import {sendRequestForm} from '../services/data-lookup';

const RequestFormContainer = ({history}) => {
  async function handleSubmit(formData) {
    await sendRequestForm(formData);
    history.push('/check-email', {email: formData.emails[0]});
  }

  return <RequestForm onSubmit={handleSubmit} />;
};

export default RequestFormContainer;
