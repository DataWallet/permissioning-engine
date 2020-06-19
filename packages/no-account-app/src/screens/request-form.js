import React, {useState} from 'react';

import {
  minRequirements,
  getAvailableModules,
} from '@datawallet/common/shared/ccpa-min-requirements';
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
  const {publicData, companyIdPromise} = Company.useContainer();
  const {privacyUrl} = publicData;
  const {requestType} = match.params;
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  if (!publicData) {
    return null;
  }
  if (publicData.doNotSellDisabled && requestType === ACTIONS.DO_NOT_SELL) {
    history.push('/request');
    return null;
  }
  if (!publicData.rectifyEnabled && requestType === ACTIONS.RECTIFY) {
    history.push('/request');
    return null;
  }

  async function handleSubmit(formData) {
    setSubmitting(true);
    try {
      const companyId = await companyIdPromise;
      await sendRequestForm(requestType, {
        ...formData,
        companyId,
      });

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
        modules={getAvailableModules(requestType)}
        requiredIdentityPieces={minRequirements(requestType)}
        recaptchaSiteKey={recaptchaSiteKey}
      />
    </>
  );
};

export default RequestFormContainer;
