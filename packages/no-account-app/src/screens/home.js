import React from 'react';
import Home from '@datawallet/ui/screens/data-lookup/home';

const HomeContainer = ({history}) => (
  <Home
    onRequestForm={() => history.push('/request-form')}
    onExisting={() => history.push('/existing')}
  />
);

export default HomeContainer;
