import React, {Fragment, useEffect, useState, useCallback} from 'react';

import Back from '@datawallet/ui/components/back';
import CheckPhone from '@datawallet/ui/screens/data-lookup/check-phone';

import {
  askPhoneVerification,
  sendConfirmationCode,
} from '../services/data-lookup';

const CheckPhoneContainer = ({history, location, match}) => {
  const {id} = match.params;
  const {phone} = location.state;
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async () => {
    setLoading(true);
    await askPhoneVerification(id, phone);
    setLoading(false);
  }, [id, phone]);

  useEffect(() => {
    sendMessage();
  }, [sendMessage]);

  async function onConfirm(code) {
    try {
      setLoading(true);
      await sendConfirmationCode(id, phone, code);
      setLoading(false);
      history.push(`/confirm-identity/${id}`);
    } catch (e) {
      setError(e.message || 'An error happened');
      setLoading(false);
    }
  }

  return (
    <Fragment>
      <Back url={`/confirm-identity/${id}`} />
      <CheckPhone
        error={error}
        loading={loading}
        phone={phone}
        onConfirm={onConfirm}
        onResend={sendMessage}
        onCancel={() => history.push(`/confirm-identity/${id}`)}
      />
    </Fragment>
  );
};

export default CheckPhoneContainer;
