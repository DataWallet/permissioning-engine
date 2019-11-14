import React, {useState, useCallback, useEffect} from 'react';
import {bool, func} from 'prop-types';
import {useHistory} from 'react-router-dom';
import ForgotScreen from '@datawallet/ui/screens/admin/auth/forgot';
import Notifications from '../../state/notifications';

export default function Forgot({isAuthenticating, onSendEmail}) {
  const {notify} = Notifications.useContainer();
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const {push: redirect} = useHistory();

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (email) {
        try {
          await onSendEmail(email);
          redirect('/login');
          notify({
            type: 'SUCCESS',
            message:
              "If your email exists in our database, and you've requested an email reset less than 24 hours ago, you should have received an email.",
          });
        } catch (err) {
          setError(err.message);
        }
      }
    },
    [email, notify, onSendEmail, redirect],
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
      isAuthenticating={isAuthenticating}
    />
  );
}

Forgot.propTypes = {
  isAuthenticating: bool.isRequired,
  onSendEmail: func.isRequired,
};
