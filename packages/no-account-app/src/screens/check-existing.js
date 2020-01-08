import React from 'react';
import CheckExisting from '@datawallet/ui/screens/data-lookup/check-existing';
import Back from '@datawallet/ui/components/back';
import Company from '../state/company';

const CheckExistingContainer = ({location}) => {
  const {publicData} = Company.useContainer();
  return (
    <>
      <Back url={`/existing/${location.state.email}`} />
      <CheckExisting
        email={location.state.email}
        helpUrl={publicData && publicData.helpUrl}
      />
    </>
  );
};

export default CheckExistingContainer;
