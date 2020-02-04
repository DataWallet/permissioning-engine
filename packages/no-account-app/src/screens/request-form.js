import React, {useState} from 'react';

import {minRequirements} from '@datawallet/common/shared/ccpa-min-requirements';
import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import Back from '@datawallet/ui/components/back';

import {ACTIONS} from '@datawallet/constants/cosmos';
import Company from '../state/company';
import {sendRequestForm} from '../services/data-lookup';

const recaptchaSiteKey = process.env.RECAPTCHA_SITE_KEY;

const RequestFormContainer = ({
  location: {pathname, state},
  history,
  match,
}) => {
  const {publicData} = Company.useContainer();
  const {privacyUrl} = publicData;
  const {requestType} = match.params;
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  async function handleSubmit(formData) {
    setSubmitting(true);
    try {
      await sendRequestForm(requestType, formData);
      history.push('/check-email', {
        email: formData.emails[0],
        prevUrl: pathname,
        prevState: formData,
      });
    } catch (e) {
      setSubmitError(e.message);
    }
    setSubmitting(false);
  }

  let modules;
  const requiredIdentityPieces = minRequirements(requestType);
  if (requestType === ACTIONS.DO_NOT_SELL) {
    modules = ['email'];
  } else if (requestType === ACTIONS.LOOKUP) {
    modules = ['email', 'identity'];
  } else if (
    requestType === ACTIONS.DELETE ||
    requestType === ACTIONS.DOWNLOAD
  ) {
    modules = ['email', 'phone', 'identity'];
  }

  return (
    <>
      <Back url="/request" state={{requestType}} />
      <RequestForm
        emails={state && state.emails}
        phones={state && state.phones}
        addresses={state && state.addresses}
        identity={state && state.identity}
        privacyUrl={privacyUrl}
        requestType={requestType}
        submitError={submitError}
        submitting={submitting}
        onSubmit={handleSubmit}
        modules={modules}
        requiredIdentityPieces={requiredIdentityPieces}
        recaptchaSiteKey={recaptchaSiteKey}
      />
    </>
  );
};

export default RequestFormContainer;
