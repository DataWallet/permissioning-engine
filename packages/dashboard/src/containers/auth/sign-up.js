import React, {useState} from 'react';
import {func} from 'prop-types';
import {useHistory} from 'react-router-dom';
import SignUpScreen from '@datawallet/ui/screens/admin/auth/sign-up';

export default function Register({onRegister}) {
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [errors, setErrors] = useState(null);
  const {push: redirect} = useHistory();

  async function onButtonClick(e) {
    e.preventDefault();
    if (email && companyName) {
      const registerErrors = await onRegister({companyName, email});
      if (registerErrors) {
        setErrors(registerErrors);
      } else {
        redirect('/registered');
      }
    }
  }

  return (
    <SignUpScreen
      onButtonClick={onButtonClick}
      email={email}
      onEmailChange={setEmail}
      companyName={companyName}
      onCompanyNameChange={setCompanyName}
      errors={errors}
      redirectToLoginScreen={() => redirect('/login')}
    />
  );
}

Register.propTypes = {
  onRegister: func.isRequired,
};
