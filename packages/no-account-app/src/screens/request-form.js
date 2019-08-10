import React from 'react';
import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';

const RequestFormContainer = ({history}) => {
  async function handleSubmit(formData) {
    // await sendFormData(formData)
    const {emails, phones} = formData;
    history.push('/confirm-identity', {emails, phones});
  }

  return <RequestForm onSubmit={handleSubmit} />;
};

export default RequestFormContainer;
