import React from 'react';
import PropTypes from 'prop-types';
import {Form, FormField} from 'grommet';
import {isEmail} from 'validator';

import Button from '../button';
import PasswordInput from '../password-input';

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
      component={PasswordInput}
      validate={validatePassword}
    />

    <Button type="submit">{label}</Button>
  </Form>
);

AuthForm.propTypes = {
  label: PropTypes.string,
};

AuthForm.defaultProps = {
  label: 'Confirm',
};

export default AuthForm;
