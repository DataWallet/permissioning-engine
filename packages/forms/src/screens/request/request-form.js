import React from 'react';
import RequestForm from '@datawallet/ui/screens/request/request-form';

const RequestFormContainer = ({history}) => {
  function handleSubmit(e) {
    const data = {
      email: e.target.elements.email.value,
      phone: e.target.elements.phone.value,
      firstname: e.target.elements.firstname.value,
      lastname: e.target.elements.lastname.value,
      birthday: e.target.elements.birthday.value,
      address: e.target.elements.address.value,
    };

    console.log('POST /request-form:', data);

    history.push('/confirm-identity');
  }

  return <RequestForm onSubmit={handleSubmit} />;
};

export default RequestFormContainer;
