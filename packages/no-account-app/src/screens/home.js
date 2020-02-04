import React from 'react';
import Exit from '@datawallet/ui/components/data-lookup/exit';
import Home from '@datawallet/ui/screens/data-lookup/home';
import {ACTIONS} from '@datawallet/constants/cosmos';
import Company from '../state/company';

const HomeContainer = ({history}) => {
  const {publicData} = Company.useContainer();
  const {
    name,
    address,
    city,
    state,
    phone,
    serviceHours,
    zip,
    email,
    homePageUrl,
    helpUrl,
  } = publicData;

  return (
    <>
      <Exit companyUrl={homePageUrl} />
      <Home
        companyName={name || ''}
        companyUrl={homePageUrl || ''}
        companySettings={{
          address,
          city,
          state,
          zip,
          helpUrl,
        }}
        companyContactInfo={{
          phone,
          serviceHours,
          email,
        }}
        onRequestForm={() => history.push('/request')}
        onDoNotSell={() => history.push(`/request/${ACTIONS.DO_NOT_SELL}`)}
        onExisting={() => history.push('/existing')}
      />
    </>
  );
};

export default HomeContainer;
