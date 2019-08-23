import React, {Fragment} from 'react';

import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import Back from '@datawallet/ui/components/back';

import {sendRequestForm} from '../services/data-lookup';

const RequestFormContainer = ({history}) => {
  async function handleSubmit(formData) {
    await sendRequestForm(formData);
    history.push('/check-email', {email: formData.emails[0]});
  }

  return (
    <Fragment>
      <Back url="/" />
      <RequestForm onSubmit={handleSubmit} />
    </Fragment>
  );
};

export default RequestFormContainer;
