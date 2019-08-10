import React, {useState, useEffect} from 'react';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';
import {retrieveUserData, askEmailVerification} from '../services/data-lookup';

const removeIdentity = () => {};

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
    history.push('/check-phone', {id: primaryEmail, phone});
  }

  // remove a specific id
  function onRemove(primaryEmail, identity) {
    removeIdentity(primaryEmail, identity);
    setEmails(emails);
    setPhones(phones);
  }

  // next step
  function onContinue() {
    history.push('/wait');
  }

  return (
    <ConfirmIdentity
      emails={emails}
      phones={phones}
      onContinue={onContinue}
      onConfirmPhone={onConfirmPhone}
      onConfirmEmail={askEmailVerification}
      onRemove={onRemove}
    />
  );
};

export default ConfirmIdentityContainer;
