import React from 'react';
import RequestForm from '@datawallet/ui/screens/request/request-form';
import {sendRequestForm} from '../../services/request';

const RequestFormContainer = ({history}) => {
  async function handleSubmit(formData) {
    await sendRequestForm(formData);
    history.push('/confirm-identity', {id: formData.email || formData.phone});
  }

  return <RequestForm onSubmit={handleSubmit} />;
};

export default RequestFormContainer;
