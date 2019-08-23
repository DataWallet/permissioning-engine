import React, {Fragment, useState} from 'react';

import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import Back from '@datawallet/ui/components/back';

import {sendRequestForm} from '../services/data-lookup';

const RequestFormContainer = ({history}) => {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(formData) {
    setSubmitting(true);
    await sendRequestForm(formData);
    setSubmitting(false);
    history.push('/check-email', {email: formData.emails[0]});
  }

  return (
    <Fragment>
      <Back url="/" />
      <RequestForm submitting={submitting} onSubmit={handleSubmit} />
    </Fragment>
  );
};

export default RequestFormContainer;
