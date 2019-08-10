import React from 'react';
import CheckEmail from '@datawallet/ui/screens/data-lookup/check-email';

const CheckEmailContainer = ({location}) => {
  return <CheckEmail email={location.state.email} />;
};

export default CheckEmailContainer;
