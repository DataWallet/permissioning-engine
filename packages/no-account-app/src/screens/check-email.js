import React from 'react';

import Back from '@datawallet/ui/components/back';
import CheckEmail from '@datawallet/ui/screens/data-lookup/check-email';

const CheckEmailContainer = ({location}) => {
  return (
    <>
      <Back url="/request-form" />
      <CheckEmail email={location.state.email} />
    </>
  );
};

export default CheckEmailContainer;
