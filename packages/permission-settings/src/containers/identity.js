import React from 'react';
import IdentityScreen from '@datawallet/ui/screens/identity';

import User from '../state/user';

const Identity = ({history}) => {
  const user = User.useContainer();

  return (
    <IdentityScreen
      name={user.userId}
      emails={user.emails}
      phones={user.phones}
      onRequestForm={() => history.push('/identity/form')}
    />
  );
};

export default function IdentityContainer(props) {
  return (
    <User.Provider>
      <Identity {...props} />
    </User.Provider>
  );
}
