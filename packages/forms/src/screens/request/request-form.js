import React from 'react';
import RequestForm from '@datawallet/ui/screens/request/request-form';
import {sendRequestForm} from '../../services/request';

const RequestFormContainer = ({history}) => {
  async function handleSubmit(e) {
    const formData = {
      email: e.target.elements.email.value,
      phone: e.target.elements.phone.value,
      firstname: e.target.elements.firstname.value,
      lastname: e.target.elements.lastname.value,
      birthday: e.target.elements.birthday.value,
      address: e.target.elements.address.value,
    };

    await sendRequestForm(formData);

    history.push('/confirm-identity');
  }

  return <RequestForm onSubmit={handleSubmit} />;
};

export default RequestFormContainer;
