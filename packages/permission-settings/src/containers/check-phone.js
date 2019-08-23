import React from 'react';
import Content from '@datawallet/ui/components/permissioning-app/content';
import CheckPhoneScreen from '@datawallet/ui/screens/data-lookup/check-phone';
import Back from '@datawallet/ui/components/back';

import Phone from '../state/phone';

const CheckPhone = () => {
  const phone = Phone.useContainer();

  return (
    <Content>
      <Back url={`/accounts/confirm/${phone.id}`} />

      <CheckPhoneScreen
        error={phone.error}
        loading={phone.loading}
        phone={phone.phone}
        onConfirm={phone.onConfirm}
        onResend={phone.onResend}
        onCancel={phone.onCancel}
      />
    </Content>
  );
};

export default function CheckPhoneContainer({history, location, match}) {
  return (
    <Phone.Provider initialState={{history, location, match}}>
      <CheckPhone />
    </Phone.Provider>
  );
}
