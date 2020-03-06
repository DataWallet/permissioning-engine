import React, {useState, useCallback} from 'react';
import {useHistory} from 'react-router-dom';
import LoginScreen from '@datawallet/ui/screens/admin/auth/login';
import Authentication from '../../state/authentication';

export default function Login() {
  const {
    authenticating,
    authenticationError,
    login,
  } = Authentication.useContainer();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {push: redirect} = useHistory();

  const onButtonClick = useCallback(
    e => {
      e.preventDefault();
      if (email && password) {
        login({email, password});
      }
    },
    [email, login, password],
  );

  return (
    <LoginScreen
      onForgotPasswordClick={() => redirect('/forgot')}
      onButtonClick={onButtonClick}
      email={email}
      onEmailChange={setEmail}
      password={password}
      onPasswordChange={setPassword}
      isAuthenticating={authenticating}
      error={authenticationError}
    />
  );
}
