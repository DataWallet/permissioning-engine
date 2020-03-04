import React, {useState, useCallback, useEffect} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import ResetScreen from '@datawallet/ui/screens/admin/auth/reset';
import Notifications from '../../state/notifications';
import Authentication from '../../state/authentication';

export default function Reset() {
  const {
    authenticating,
    resetPasswordWithToken,
    getEmailWithResetPasswordToken,
  } = Authentication.useContainer();
  const {notify} = Notifications.useContainer();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');
  const [error, setError] = useState(null);
  const {push: redirect} = useHistory();
  const {resetToken} = useParams();

  const disabled =
    authenticating || !newPassword || newPassword !== passwordRepeat;

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (newPassword && newPassword === passwordRepeat) {
        try {
          await resetPasswordWithToken({
            password: newPassword,
            token: resetToken,
          });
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
    [newPassword, passwordRepeat, resetPasswordWithToken, resetToken, notify],
  );

  useEffect(() => {
    async function fetchEmail() {
      if (!email && resetToken) {
        try {
          setEmail(await getEmailWithResetPasswordToken(resetToken));
        } catch (e) {
          redirect('/login');
        }
      }
    }
    fetchEmail();
  }, [email, getEmailWithResetPasswordToken, redirect, resetToken]);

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
      isAuthenticating={authenticating}
    />
  );
}
