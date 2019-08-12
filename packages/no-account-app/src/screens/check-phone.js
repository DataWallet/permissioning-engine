import React, {useEffect, useState} from 'react';
import CheckPhone from '@datawallet/ui/screens/data-lookup/check-phone';

import {
  askPhoneVerification,
  sendConfirmationCode,
} from '../services/data-lookup';

const CheckPhoneContainer = ({history, location, match}) => {
  const {id} = match.params;
  const {phone} = location.state;
  const [error, setError] = useState(false);

  const sendMessage = () => {
    askPhoneVerification(id, phone);
  };

  useEffect(sendMessage, [id]);

  async function onConfirm(code) {
    try {
      await sendConfirmationCode(id, phone, code);
      history.push(`/confirm-identity/${id}`);
    } catch (e) {
      setError(true);
    }
  }

  return (
    <CheckPhone
      error={error}
      phone={phone}
      onConfirm={onConfirm}
      onResend={sendMessage}
      onCancel={() => history.push(`/confirm-identity/${id}`)}
    />
  );
};

export default CheckPhoneContainer;
