import React, {useState, useCallback, useEffect} from 'react';
import {bool, func} from 'prop-types';
import {useHistory, useParams} from 'react-router-dom';
import JoinScreen from '@datawallet/ui/screens/admin/auth/join';

export default function Join({
  getInfoWithInviteToken,
  isAuthenticating,
  onJoin,
}) {
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('…');
  const [newPassword, setNewPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const {push: redirect} = useHistory();
  const {inviteToken} = useParams();

  const disabled =
    isAuthenticating ||
    !newPassword ||
    newPassword !== passwordRepeat ||
    !name ||
    toast;

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (name && newPassword && newPassword === passwordRepeat) {
        try {
          await onJoin({password: newPassword, token: inviteToken, name});
          // TODO: replace this by redirect to login + show notification
          setToast(
            'Your account was created successfully. You can now login with your newly created credentials',
          );
        } catch (err) {
          setError(err.message);
        }
      }
    },
    [inviteToken, name, newPassword, onJoin, passwordRepeat],
  );

  useEffect(() => {
    async function fetchEmail() {
      if (!email && inviteToken) {
        try {
          const info = await getInfoWithInviteToken(inviteToken);
          setEmail(info.email);
          setCompanyName(info.companyName);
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
      toast={toast}
      error={error}
      disabled={disabled}
      isAuthenticating={isAuthenticating}
    />
  );
}

Join.propTypes = {
  isAuthenticating: bool.isRequired,
  onJoin: func.isRequired,
  getInfoWithInviteToken: func.isRequired,
};
