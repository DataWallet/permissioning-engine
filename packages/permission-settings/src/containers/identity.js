import React from 'react';
import IdentityScreen from '@datawallet/ui/screens/identity';

const IdentityContainer = ({history}) => (
  <IdentityScreen
    name="Particio"
    emails={['julien@datawallet.com']}
    phones={['+4915732707208']}
    onRequestForm={() => history.push('/identity/form')}
  />
);

export default IdentityContainer;
