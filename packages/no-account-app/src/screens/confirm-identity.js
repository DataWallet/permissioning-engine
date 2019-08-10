import React, {useState, useEffect} from 'react';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';
import {retrieveUserData} from '../services/data-lookup';

const resendEmail = () => {};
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
  function onConfirm(primaryEmail, phone) {
    history.push('/phone-code', {id: primaryEmail, phone});
  }

  // resend a confirmation email
  function onResend(primaryEmail, email) {
    resendEmail('send email', primaryEmail, email);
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
      onConfirm={onConfirm}
      onResend={onResend}
      onRemove={onRemove}
    />
  );
};

export default ConfirmIdentityContainer;
