import React, {useState, useEffect} from 'react';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';

import {
  retrieveUserData,
  askEmailVerification,
  removeUserIdentity,
} from '../services/data-lookup';

const ConfirmIdentityContainer = ({history, match}) => {
  const {id} = match.params;

  const [emails, setEmails] = useState([]);
  const [phones, setPhones] = useState([]);

  useEffect(() => {
    async function setUser() {
      const user = await retrieveUserData(id);

      setEmails(user.emails);
      setPhones(user.phones);
    }

    setUser();
  }, [id]);

  // go to phone code confirmation
  function onConfirmPhone(uid, phone) {
    history.push(`/confirm-identity/${uid}/phone`, {id: uid, phone});
  }

  // remove a specific email address
  function onRemoveEmail(uid, email) {
    removeUserIdentity(uid, {email});
    setEmails(emails.filter(e => e.id !== email));
  }

  // remove a specific phone number
  function onRemovePhone(uid, phone) {
    removeUserIdentity(uid, {phone});
    setPhones(phones.filter(p => p.id !== phone));
  }

  return (
    <ConfirmIdentity
      id={id}
      emails={emails}
      phones={phones}
      onContinue={() => history.push('/wait')}
      onConfirmEmail={askEmailVerification}
      onConfirmPhone={onConfirmPhone}
      onRemoveEmail={onRemoveEmail}
      onRemovePhone={onRemovePhone}
    />
  );
};

export default ConfirmIdentityContainer;
