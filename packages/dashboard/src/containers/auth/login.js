import React, {useState} from 'react';
import {bool, func, string} from 'prop-types';
import {useHistory} from 'react-router-dom';
import LoginScreen from '@datawallet/ui/screens/admin/auth/login';

export default function Login({isAuthenticating, onLogin, error}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {push: redirect} = useHistory();

  function onButtonClick(e) {
    e.preventDefault();
    if (email && password) {
      onLogin({email, password});
    }
  }

  return (
    <LoginScreen
      onForgotPasswordClick={() => redirect('/forgot')}
      onButtonClick={onButtonClick}
      email={email}
      onEmailChange={setEmail}
      password={password}
      onPasswordChange={setPassword}
      isAuthenticating={isAuthenticating}
      error={error}
    />
  );
}

Login.defaultProps = {
  error: null,
};

Login.propTypes = {
  isAuthenticating: bool.isRequired,
  onLogin: func.isRequired,
  error: string,
};
