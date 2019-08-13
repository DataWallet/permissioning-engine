import React from 'react';
import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import Content from '@datawallet/ui/components/permissioning-app/content';

import User from '../state/user';

const IdentityForm = ({history}) => {
  const user = User.useContainer();

  async function onSubmit() {
    history.push('/identity/confirm');
  }

  return (
    <Content>
      <RequestForm
        emails={user.emails}
        phones={user.phones}
        onSubmit={onSubmit}
      />
    </Content>
  );
};

export default function IdentityFormContainer(props) {
  return (
    <User.Provider>
      <IdentityForm {...props} />
    </User.Provider>
  );
}
