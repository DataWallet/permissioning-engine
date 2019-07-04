import React from 'react';
import {storiesOf} from '@storybook/react';
import Container from '@datawallet/ui';
import LoginForm from '@datawallet/forms/src/auth/login';
import RegisterForm from '@datawallet/forms/src/auth/register';

storiesOf('Forms/Auth', module)
  .add('Login', () => (
    <Container boxBackground="light-1">
      <LoginForm />
    </Container>
  ))
  .add('Register', () => (
    <Container boxBackground="light-1">
      <RegisterForm />
    </Container>
  ));
