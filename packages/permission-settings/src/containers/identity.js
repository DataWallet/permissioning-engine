import React from 'react';
import {useHistory} from 'react-router';
import IdentityScreen from '@datawallet/ui/screens/identity';

import User from '../state/user';
import Company from '../state/company';

const Identity = () => {
  const user = User.useContainer();
  const history = useHistory();
  const {publicData} = Company.useContainer();

  return (
    <IdentityScreen
      companyName={publicData.name}
      name={user.userId}
      emails={user.emails}
      phones={user.phones}
      onRequestForm={() => history.push('/accounts/form')}
      verified
    />
  );
};

export default function IdentityContainer() {
  return <Identity />;
}
