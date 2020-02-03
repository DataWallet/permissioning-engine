import React, {useState, useEffect, useCallback} from 'react';
import {ACTIONS} from '@datawallet/constants/cosmos';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';

import {
  retrieveUserData,
  askEmailVerification,
  removeUserIdentity,
  updateUserIdentity,
  startLookupProcess,
} from '../services/data-lookup';

const ConfirmIdentityContainer = ({history, match}) => {
  const {id} = match.params;

  const [emails, setEmails] = useState([]);
  const [phones, setPhones] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [identity, setIdentity] = useState({
    firstName: '',
    lastName: '',
    middleNames: '',
  });

  const fetchUser = useCallback(async () => {
    const user = await retrieveUserData(id);

    setEmails(user.emails);
    setPhones(user.phones);
    setAddresses(user.addresses);
    setIdentity(user.identity);
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchUser();
    }
  }, [fetchUser, id]);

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

  async function onAddNewData(newData) {
    await updateUserIdentity(id, newData);
    await fetchUser();
  }

  function onContinue(action) {
    return async () => {
      await startLookupProcess({userId: id, requestType: action});
      history.push(`/wait/${action}`);
    };
  }

  return (
    <ConfirmIdentity
      id={id}
      emails={emails}
      phones={phones}
      identity={identity}
      addresses={addresses}
      onRequestDownload={onContinue(ACTIONS.DOWNLOAD)}
      onRequestDeletion={onContinue(ACTIONS.DELETE)}
      onCategoriesDownload={onContinue(ACTIONS.LOOKUP)}
      onConfirmEmail={askEmailVerification}
      onConfirmPhone={onConfirmPhone}
      onRemoveEmail={onRemoveEmail}
      onRemovePhone={onRemovePhone}
      onAddNewData={onAddNewData}
    />
  );
};

export default ConfirmIdentityContainer;
