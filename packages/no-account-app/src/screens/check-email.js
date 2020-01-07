import React from 'react';

import Back from '@datawallet/ui/components/back';
import CheckEmail from '@datawallet/ui/screens/data-lookup/check-email';
import Company from '../state/company';

const CheckEmailContainer = ({location}) => {
  const {publicData} = Company.useContainer();
  return (
    <>
      <Back url="/request-form" />
      <CheckEmail
        email={location.state.email}
        helpUrl={publicData && publicData.helpUrl}
      />
    </>
  );
};

export default CheckEmailContainer;
