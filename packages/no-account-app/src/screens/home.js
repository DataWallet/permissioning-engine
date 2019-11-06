import React from 'react';
import Exit from '@datawallet/ui/components/data-lookup/exit';
import Home from '@datawallet/ui/screens/data-lookup/home';
import Company from '../state/company';

const HomeContainer = ({history}) => {
  const {publicData} = Company.useContainer();

  return (
    <>
      <Exit />
      <Home
        companyName={publicData.name}
        onRequestForm={() => history.push('/request-form')}
        onExisting={() => history.push('/existing')}
      />
    </>
  );
};

export default HomeContainer;
