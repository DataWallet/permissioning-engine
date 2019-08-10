import React, {useState} from 'react';
import ConfirmIdentity from '@datawallet/ui/screens/data-lookup/confirm-identity';

const resendEmail = () => {};
const removeID = () => {};

const ConfirmIdentityContainer = ({history, location}) => {
  const [emails, setEmails] = useState(
    location.state.emails.map(email => ({email, confirmed: false})),
  );

  const [phones, setPhones] = useState(
    location.state.phones.map(phone => ({phone, confirmed: false})),
  );

  // go to phone code confirmation
  function onConfirm(primaryEmail, phone) {
    history.push('/phone-code', {id: primaryEmail, phone});
  }

  // resend a confirmation email
  function onResend(primaryEmail, email) {
    resendEmail('send email', primaryEmail, email);
  }

  // remove a specific id
  function onRemove(primaryEmail, id) {
    removeID(primaryEmail, id);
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
