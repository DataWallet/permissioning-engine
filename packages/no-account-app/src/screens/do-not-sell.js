import React, {useState} from 'react';

import DoNotSellForm from '@datawallet/ui/screens/data-lookup/do-not-sell-form';
import Back from '@datawallet/ui/components/back';

import {sendDoNotSellForm} from '../services/data-lookup';

const DoNotSellFormContainer = ({history}) => {
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  async function handleSubmit({email}) {
    setSubmitting(true);
    try {
      await sendDoNotSellForm({email});
      history.push('/check-email', {email});
    } catch (e) {
      setSubmitError(e.message);
    }
    setSubmitting(false);
  }

  return (
    <>
      <Back url="/" />
      <DoNotSellForm
        submitError={submitError}
        submitting={submitting}
        onSubmit={handleSubmit}
      />
    </>
  );
};

export default DoNotSellFormContainer;
