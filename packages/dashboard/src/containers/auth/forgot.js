import React, {useState, useCallback, useEffect} from 'react';
import {bool, func} from 'prop-types';
import {useHistory} from 'react-router-dom';
import ForgotScreen from '@datawallet/ui/screens/admin/auth/forgot';

export default function Forgot({isAuthenticating, onSendEmail}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const {push: redirect} = useHistory();

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (email) {
        try {
          await onSendEmail(email);
          setToast(
            "If your email exists in our database, and you've requested an email reset less than 24 hours ago, you should have received an email.",
          );
        } catch (err) {
          setError(err.message);
          setToast(null);
        }
      }
    },
    [email, onSendEmail],
  );

  useEffect(() => {
    if (error) {
      setError(null);
    }
  }, [email]); // eslint-disable-line

  return (
    <ForgotScreen
      onBackToLogin={() => redirect('/login')}
      onButtonClick={onButtonClick}
      email={email}
      onEmailChange={setEmail}
      error={error}
      toast={toast}
      isAuthenticating={isAuthenticating}
    />
  );
}

Forgot.propTypes = {
  isAuthenticating: bool.isRequired,
  onSendEmail: func.isRequired,
};
