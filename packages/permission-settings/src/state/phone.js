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

  const sendMessage = () => {
    askPhoneVerification(id, phone);
  };

  useEffect(sendMessage, [id]);

  async function onConfirm(code) {
    try {
      await sendConfirmationCode(id, phone, code);
      history.push(`/accounts/confirm/${id}`);
    } catch (e) {
      setError(true);
    }
  }

  const onResend = () => askPhoneVerification(id, phone);
  const onCancel = () => history.push(`/accounts/confirm/${id}`);

  return {id, phone, error, onConfirm, onResend, onCancel};
}

const Phone = createContainer(usePhone);

export default Phone;
