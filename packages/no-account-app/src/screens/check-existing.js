import React from 'react';
import CheckExisting from '@datawallet/ui/screens/data-lookup/check-existing';
import Back from '@datawallet/ui/components/back';

const CheckExistingContainer = ({location}) => {
  return (
    <>
      <Back url={`/existing/${location.state.email}`} />
      <CheckExisting email={location.state.email} />
    </>
  );
};

export default CheckExistingContainer;
