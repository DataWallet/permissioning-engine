import React from 'react';
import Home from '@datawallet/ui/screens/request/home';

const HomeContainer = ({history}) => (
  <Home
    onAccount={() => history.push('/account')}
    onRequestForm={() => history.push('/request-form')}
  />
);

export default HomeContainer;
