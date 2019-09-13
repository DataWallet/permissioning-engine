import React from 'react';
import Exit from '@datawallet/ui/components/data-lookup/exit';
import Home from '@datawallet/ui/screens/data-lookup/home';

const HomeContainer = ({history}) => (
  <>
    <Exit />
    <Home
      onRequestForm={() => history.push('/request-form')}
      onExisting={() => history.push('/existing')}
    />
  </>
);

export default HomeContainer;
