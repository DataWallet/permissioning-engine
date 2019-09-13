import {useEffect, useState} from 'react';
import {createContainer} from 'unstated-next';

import {
  askPhoneVerification,
  sendConfirmationCode,
} from '../services/data-lookup';

function usePhone({history, location, match}) {
  const {id} = match.params;
  const {phone} = location.state;
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function sendMessage() {
      setLoading(true);
      await askPhoneVerification(id, phone);
      setLoading(false);
    }
    sendMessage();
  }, [id, phone]);

  async function onConfirm(code) {
    try {
      setLoading(true);
      await sendConfirmationCode(id, phone, code);
      history.push(`/accounts/confirm/${id}`);
      setLoading(false);
    } catch (e) {
      setError(true);
    }
  }

  const onResend = () => askPhoneVerification(id, phone);
  const onCancel = () => history.push(`/accounts/confirm/${id}`);

  return {id, phone, error, loading, onConfirm, onResend, onCancel};
}

const Phone = createContainer(usePhone);

export default Phone;
