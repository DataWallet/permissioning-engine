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
  function onConfirmPhone(primaryEmail, phone) {
    history.push(`/confirm-identity/${id}/phone`, {id: primaryEmail, phone});
  }

  // remove a specific email address
  function onRemoveEmail(primaryEmail, email) {
    removeUserIdentity(primaryEmail, {email});
    setEmails(emails.filter(e => e.id !== email));
  }

  // remove a specific phone number
  function onRemovePhone(primaryEmail, phone) {
    removeUserIdentity(primaryEmail, {phone});
    setPhones(phones.filter(p => p.id !== phone));
  }

  return (
    <ConfirmIdentity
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
