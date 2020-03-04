import React, {useState, useCallback, useEffect} from 'react';
import {useHistory} from 'react-router-dom';
import ForgotScreen from '@datawallet/ui/screens/admin/auth/forgot';
import Notifications from '../../state/notifications';
import Authentication from '../../state/authentication';

export default function Forgot() {
  const {authenticating, requestEmailResetLink} = Authentication.useContainer();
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
          await requestEmailResetLink(email);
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
    [email, notify, redirect, requestEmailResetLink],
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
      isAuthenticating={authenticating}
    />
  );
}
