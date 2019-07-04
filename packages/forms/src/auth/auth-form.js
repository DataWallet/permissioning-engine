import React from 'react';
import {Form, FormField} from 'grommet';
import {isEmail} from 'validator';

import Button from '@datawallet/ui/components/button';
import Password from './password';

const validateEmail = email => (isEmail(email) ? null : 'Email is not valid');

const validatePassword = password =>
  password.length >= 5 ? null : 'Password should be at least 5 characters long';

const AuthForm = ({label, ...props}) => (
  <Form {...props}>
    <FormField required name="email" label="Email" validate={validateEmail} />

    <FormField
      required
      name="password"
      label="Password"
      component={Password}
      validate={validatePassword}
    />

    <Button type="submit">{label}</Button>
  </Form>
);

export default AuthForm;
