import React, {useState, useCallback, useEffect} from 'react';
import {bool, func} from 'prop-types';
import {useHistory, useParams} from 'react-router-dom';
import ResetScreen from '@datawallet/ui/screens/admin/auth/reset';
import Notifications from '../../state/notifications';

export default function Reset({
  getEmailWithResetToken,
  isAuthenticating,
  onResetPassword,
}) {
  const {notify} = Notifications.useContainer();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');
  const [error, setError] = useState(null);
  const {push: redirect} = useHistory();
  const {resetToken} = useParams();

  const disabled =
    isAuthenticating || !newPassword || newPassword !== passwordRepeat;

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (newPassword && newPassword === passwordRepeat) {
        try {
          await onResetPassword({password: newPassword, token: resetToken});
          // TODO: replace this by redirect to login + show notification
          notify({
            message:
              'Your password was reset successfully. You can now login with your new password',
            type: 'SUCCESS',
          });
        } catch (err) {
          setError(err.message);
        }
      }
    },
    [newPassword, passwordRepeat, onResetPassword, resetToken, notify],
  );

  useEffect(() => {
    async function fetchEmail() {
      if (!email && resetToken) {
        try {
          setEmail(await getEmailWithResetToken(resetToken));
        } catch (e) {
          redirect('/login');
        }
      }
    }
    fetchEmail();
  }, [email, getEmailWithResetToken, redirect, resetToken]);

  return (
    <ResetScreen
      email={email}
      newPassword={newPassword}
      onNewPasswordChange={setNewPassword}
      passwordRepeat={passwordRepeat}
      onPasswordRepeatChange={setPasswordRepeat}
      error={error}
      onButtonClick={onButtonClick}
      onBackToLogin={() => redirect('/login')}
      disabled={disabled}
      isAuthenticating={isAuthenticating}
    />
  );
}

Reset.propTypes = {
  isAuthenticating: bool.isRequired,
  onResetPassword: func.isRequired,
  getEmailWithResetToken: func.isRequired,
};
