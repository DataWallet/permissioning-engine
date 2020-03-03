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
  const [info, setInfo] = useState({
    email: '',
    name: '',
    companyName: '…',
    registrationInitialIntent: null,
    registrationInitialTier: null,
  });
  const [newPassword, setNewPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');
  const [error, setError] = useState(null);
  const {push: redirect} = useHistory();
  const {inviteToken} = useParams();

  const disabled =
    authenticating ||
    !newPassword ||
    newPassword !== passwordRepeat ||
    !info.name;

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (info.name && newPassword && newPassword === passwordRepeat) {
        try {
          await onJoinWithToken({
            password: newPassword,
            token: inviteToken,
            name: info.name,
          });
          redirect('/login');
          notify({
            message:
              'Your account was created successfully. You will now be automatically logged in.',
            type: 'SUCCESS',
          });
          await login({email: info.email, password: newPassword});
        } catch (err) {
          setError(err.message);
        }
      }
    },
    [
      info.name,
      info.email,
      newPassword,
      passwordRepeat,
      onJoinWithToken,
      inviteToken,
      redirect,
      notify,
      login,
    ],
  );

  useEffect(() => {
    async function fetchEmail() {
      if (!info.email && inviteToken) {
        try {
          setInfo(await getInfoWithToken(inviteToken));
        } catch (e) {
          redirect('/login');
        }
      }
    }
    fetchEmail();
  }, [redirect, inviteToken, getInfoWithToken, info.email]);

  return (
    <JoinScreen
      companyName={info.companyName}
      onButtonClick={onButtonClick}
      onBackToLoginClick={() => redirect('/login')}
      email={info.email}
      newPassword={newPassword}
      onChangeNewPassword={setNewPassword}
      passwordRepeat={passwordRepeat}
      onChangePasswordRepeat={setPasswordRepeat}
      name={info.name}
      onChangeName={name => setInfo(prevInfo => ({...prevInfo, name}))}
      error={error}
      disabled={disabled}
      isAuthenticating={authenticating}
    />
  );
}
