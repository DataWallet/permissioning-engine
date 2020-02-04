import React from 'react';

import Back from '@datawallet/ui/components/back';
import CheckEmail from '@datawallet/ui/screens/data-lookup/check-email';
import Company from '../state/company';

const CheckEmailContainer = ({location: {state}}) => {
  const {publicData} = Company.useContainer();

  return (
    <>
      <Back url={state && state.prevUrl} state={state && state.prevState} />
      <CheckEmail
        email={state && state.email}
        helpUrl={publicData && publicData.helpUrl}
      />
    </>
  );
};

export default CheckEmailContainer;
