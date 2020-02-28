import React, {useState, useCallback, useEffect} from 'react';
import {bool, func} from 'prop-types';
import {useHistory, useParams} from 'react-router-dom';
import JoinScreen from '@datawallet/ui/screens/admin/auth/join';
import Notifications from '../../state/notifications';

export default function Join({
  getInfoWithInviteToken,
  isAuthenticating,
  onJoin,
  onLogin,
}) {
  const {notify} = Notifications.useContainer();
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('…');
  const [newPassword, setNewPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState(null);
  const {push: redirect} = useHistory();
  const {inviteToken} = useParams();

  const disabled =
    isAuthenticating || !newPassword || newPassword !== passwordRepeat || !name;

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (name && newPassword && newPassword === passwordRepeat) {
        try {
          await onJoin({password: newPassword, token: inviteToken, name});
          redirect('/login');
          notify({
            message:
              'Your account was created successfully. You will now be automatically logged in.',
            type: 'SUCCESS',
          });
          await onLogin({email, password: newPassword});
        } catch (err) {
          setError(err.message);
        }
      }
    },
    [
      name,
      newPassword,
      passwordRepeat,
      onJoin,
      inviteToken,
      redirect,
      notify,
      onLogin,
      email,
    ],
  );

  useEffect(() => {
    async function fetchEmail() {
      if (!email && inviteToken) {
        try {
          const info = await getInfoWithInviteToken(inviteToken);
          setEmail(info.email);
          setCompanyName(info.companyName);
          setName(info.name);
        } catch (e) {
          redirect('/login');
        }
      }
    }
    fetchEmail();
  }, [email, getInfoWithInviteToken, redirect, inviteToken]);

  return (
    <JoinScreen
      companyName={companyName}
      onButtonClick={onButtonClick}
      onBackToLoginClick={() => redirect('/login')}
      email={email}
      newPassword={newPassword}
      onChangeNewPassword={setNewPassword}
      passwordRepeat={passwordRepeat}
      onChangePasswordRepeat={setPasswordRepeat}
      name={name}
      onChangeName={setName}
      error={error}
      disabled={disabled}
      isAuthenticating={isAuthenticating}
    />
  );
}

Join.propTypes = {
  isAuthenticating: bool.isRequired,
  onJoin: func.isRequired,
  onLogin: func.isRequired,
  getInfoWithInviteToken: func.isRequired,
};
