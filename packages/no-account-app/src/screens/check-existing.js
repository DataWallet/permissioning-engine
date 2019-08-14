import React from 'react';
import CheckExisting from '@datawallet/ui/screens/data-lookup/check-existing';

const CheckExistingContainer = ({location}) => {
  return <CheckExisting email={location.state.email} />;
};

export default CheckExistingContainer;
