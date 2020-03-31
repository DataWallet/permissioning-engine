import React, {useState} from 'react';

import {minRequirements} from '@datawallet/common/shared/ccpa-min-requirements';
import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import Back from '@datawallet/ui/components/back';

import {ACTIONS} from '@datawallet/constants/cosmos';
import Company from '../state/company';
import {sendRequestForm} from '../services/data-lookup';

const recaptchaSiteKey = process.env.RECAPTCHA_SITE_KEY;

const SaleFormContainer = ({location: {state, pathname}, history}) => {
  const {publicData, companyIdPromise} = Company.useContainer();
  const {privacyUrl} = publicData;
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  async function handleSubmit(formData) {
    setSubmitting(true);
    try {
      const companyId = await companyIdPromise;
      await sendRequestForm(ACTIONS.DO_NOT_SELL, {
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
      <Back url="/" />
      <RequestForm
        emails={state && state.emails}
        phones={state && state.phones}
        addresses={state && state.addresses}
        identity={state && state.identity}
        privacyUrl={privacyUrl}
        requestType={ACTIONS.DO_NOT_SELL}
        submitError={submitError}
        submitting={submitting}
        onSubmit={handleSubmit}
        modules={['email']}
        requiredIdentityPieces={minRequirements(ACTIONS.DO_NOT_SELL)}
        recaptchaSiteKey={recaptchaSiteKey}
      />
    </>
  );
};

export default SaleFormContainer;
