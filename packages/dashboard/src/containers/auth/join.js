import React, {useState, useCallback, useEffect} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import JoinScreen from '@datawallet/ui/screens/admin/auth/join';
import Notifications from '../../state/notifications';
import Authentication from '../../state/authentication';

export default function Join() {
  const {
    authenticating,
    getInfoWithToken,
    login,
    onJoinWithToken,
  } = Authentication.useContainer();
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
    authenticating || !newPassword || newPassword !== passwordRepeat || !name;

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (name && newPassword && newPassword === passwordRepeat) {
        try {
          await onJoinWithToken({
            password: newPassword,
            token: inviteToken,
            name,
          });
          redirect('/login');
          notify({
            message:
              'Your account was created successfully. You will now be automatically logged in.',
            type: 'SUCCESS',
          });
          await login({email, password: newPassword});
        } catch (err) {
          setError(err.message);
        }
      }
    },
    [
      name,
      newPassword,
      passwordRepeat,
      onJoinWithToken,
      inviteToken,
      redirect,
      notify,
      login,
      email,
    ],
  );

  useEffect(() => {
    async function fetchEmail() {
      if (!email && inviteToken) {
        try {
          const info = await getInfoWithToken(inviteToken);
          setEmail(info.email);
          setCompanyName(info.companyName);
          setName(info.name);
        } catch (e) {
          redirect('/login');
        }
      }
    }
    fetchEmail();
  }, [email, redirect, inviteToken, getInfoWithToken]);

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
      isAuthenticating={authenticating}
    />
  );
}
