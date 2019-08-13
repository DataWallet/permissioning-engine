import {useState, useEffect} from 'react';
import {createContainer} from 'unstated-next';

import {
  retrieveUserData,
  removeUserIdentity,
  askEmailVerification,
} from '../services/data-lookup';

function useIdentityConfirmation({id, history}) {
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

  const onConfirmEmail = askEmailVerification;

  // go to phone code confirmation
  function onConfirmPhone(primaryEmail, phone) {
    history.push(`/identity/confirm/${id}/phone`, {id: primaryEmail, phone});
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

  const onContinue = () => history.push('/requests');

  return {
    id,
    emails,
    phones,
    onConfirmEmail,
    onConfirmPhone,
    onRemoveEmail,
    onRemovePhone,
    onContinue,
  };
}

export default createContainer(useIdentityConfirmation);
