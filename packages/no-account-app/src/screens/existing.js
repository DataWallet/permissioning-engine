import React, {useState} from 'react';
import isEmail from 'validator/lib/isEmail';

import Back from '@datawallet/ui/components/back';
import Existing from '@datawallet/ui/screens/data-lookup/existing-request';

import Company from '../state/company';
import {askDataResults} from '../services/data-lookup';

const ExistingContainer = ({history, match}) => {
  const {publicData} = Company.useContainer();
  const {homePageUrl} = publicData;
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function onContinue(email) {
    if (!isEmail(email)) {
      setError('The given email is incorrect');
    } else {
      try {
        setLoading(true);
        await askDataResults(email);
        setLoading(false);
        history.push('/check-existing', {email});
      } catch (e) {
        setError(
          e.message || 'An error happened while processing your request',
        );
        setLoading(false);
      }
    }
  }

  return (
    <>
      <Back url="/" />
      <Existing
        companyUrl={homePageUrl}
        error={error}
        prevEmail={match.params.email}
        loading={loading}
        onCancel={() => history.push('/')}
        onContinue={onContinue}
      />
    </>
  );
};

export default ExistingContainer;
