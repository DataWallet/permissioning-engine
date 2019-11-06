import React from 'react';
import IdentityScreen from '@datawallet/ui/screens/identity';

import User from '../state/user';
import Company from '../state/company';

const Identity = ({history}) => {
  const user = User.useContainer();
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

export default function IdentityContainer(props) {
  return <Identity {...props} />;
}
