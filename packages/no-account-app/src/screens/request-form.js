import React, {useState} from 'react';

import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import Back from '@datawallet/ui/components/back';

import {sendRequestForm} from '../services/data-lookup';

const RequestFormContainer = ({history}) => {
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  async function handleSubmit(formData) {
    setSubmitting(true);
    try {
      await sendRequestForm(formData);
      history.push('/check-email', {email: formData.emails[0]});
    } catch (e) {
      setSubmitError(e.message);
    }
    setSubmitting(false);
  }

  return (
    <>
      <Back url="/" />
      <RequestForm
        submitError={submitError}
        submitting={submitting}
        onSubmit={handleSubmit}
        recaptchaSiteKey={process.env.RECAPTCHA_SITE_KEY}
      />
    </>
  );
};

export default RequestFormContainer;
