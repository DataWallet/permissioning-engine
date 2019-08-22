import React from 'react';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';
import Content from '@datawallet/ui/components/permissioning-app/content';
import Back from '@datawallet/ui/components/back';

import Identity from '../state/identity';

const IdentityConfirm = () => {
  const confirm = Identity.useContainer();

  return (
    <Content>
      <Back url="/accounts/form" />

      <ConfirmIdentity
        id={confirm.id}
        emails={confirm.emails}
        phones={confirm.phones}
        onConfirmEmail={confirm.onConfirmEmail}
        onConfirmPhone={confirm.onConfirmPhone}
        onRemoveEmail={confirm.onRemoveEmail}
        onRemovePhone={confirm.onRemovePhone}
        onContinue={confirm.onContinue}
      />
    </Content>
  );
};

export default function IdentityConfirmContainer({match, history}) {
  return (
    <Identity.Provider initialState={{id: match.params.id, history}}>
      <IdentityConfirm />
    </Identity.Provider>
  );
}
