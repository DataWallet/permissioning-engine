import React from 'react';
import Wait from '@datawallet/ui/screens/data-lookup/wait';
import Company from '../state/company';

const WaitContainer = () => {
  const {publicData} = Company.useContainer();
  const {homePageUrl, name} = publicData;

  return <Wait companyUrl={homePageUrl} companyName={name} />;
};

export default WaitContainer;
