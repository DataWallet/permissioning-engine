import React, {useState} from 'react';
import RequestForm from '@datawallet/ui/screens/data-lookup/request-form';
import Content from '@datawallet/ui/components/permissioning-app/content';
import Back from '@datawallet/ui/components/back';

import User from '../state/user';
import {sendRequestForm} from '../services/data-lookup';

const IdentityForm = ({history}) => {
  const user = User.useContainer();
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(formData) {
    setSubmitting(true);
    const request = await sendRequestForm({...formData, account: true});
    setSubmitting(false);

    if (request.id) {
      history.push(`/accounts/confirm/${request.id}`);
    }
  }

  return (
    <Content>
      <Back url="/accounts" />

      <RequestForm
        submitting={submitting}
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
