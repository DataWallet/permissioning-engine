import React, {useState} from 'react';
import {parse} from 'qs';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';
import {sendConfirmationCode} from '../services/data-lookup';

const ConfirmIdentityContainer = ({history, location}) => {
  const [valid, setValid] = useState(true);

  const params = parse(location.search.slice(1));
  const id = location.state ? location.state.id : params.id;

  async function confirmIdentity(code) {
    try {
      await sendConfirmationCode(id, code);
      history.push('/wait');
    } catch (e) {
      setValid(false);
    }
  }

  return (
    <ConfirmIdentity
      code={params.code}
      valid={valid}
      onConfirm={confirmIdentity}
    />
  );
};

export default ConfirmIdentityContainer;
