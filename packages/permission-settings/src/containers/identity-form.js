import React from 'react';
import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import Content from '@datawallet/ui/components/permissioning-app/content';

import User from '../state/user';
import {sendRequestForm} from '../services/data-lookup';

const IdentityForm = ({history}) => {
  const user = User.useContainer();

  async function onSubmit(formData) {
    const callback = 'http://localhost:1234/identity/confirm/:id';
    const request = await sendRequestForm(formData, callback);

    if (request.id) {
      history.push(`/identity/confirm/${request.id}`);
    }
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
