import React from 'react';
import {bool, func, string} from 'prop-types';
import {Box, Keyboard} from 'grommet';

import RoundedBox from '../../../components/rounded-box';
import FormField from '../../../components/form-field';
import FormattedText from '../../../components/formatted-text';
import Button from '../../../components/button';
import AsyncButton from '../../../components/async-button';

export default function LoginScreen({
  onForgotPasswordClick,
  onButtonClick,
  email,
  onEmailChange,
  password,
  onPasswordChange,
  isAuthenticating,
  error,
}) {
  return (
    <Box justify="center" align="center" height="100vh" flex={{grow: 1}}>
      <RoundedBox
        containerBoxStyle={{width: 'xlarge'}}
        headerRender={() => (
          <Box
            pad={{horizontal: 'large', bottom: 'medium'}}
            border={{side: 'bottom', color: 'light-2'}}
          >
            <FormattedText
              id="auth.login.title"
              defaultMessage="Welcome"
              size="xxlarge"
            />
          </Box>
        )}
        render={() => (
          <Keyboard onEnter={onButtonClick}>
            <form>
              <Box pad={{horizontal: 'large', bottom: 'medium'}}>
                <Box gap="medium">
                  <FormField
                    name="email"
                    placeholder="Email"
                    onChange={e => onEmailChange(e.target.value)}
                    value={email}
                    autoComplete="username"
                  />
                  <FormField
                    name="password"
                    type="password"
                    placeholder="Password"
                    onChange={e => onPasswordChange(e.target.value)}
                    value={password}
                    error={error}
                    autoComplete="current-password"
                  />
                </Box>
                <Box
                  pad={{top: 'large', bottom: 'medium'}}
                  justify="between"
                  align="center"
                  direction="row"
                >
                  <Box>
                    <AsyncButton
                      pending={isAuthenticating}
                      type="submit"
                      primary
                      color="light-1"
                      label={
                        <FormattedText
                          id="auth.login.btn"
                          defaultMessage="Log in"
                          color="light-1"
                        />
                      }
                      onClick={onButtonClick}
                    />
                  </Box>
                  <Button
                    disabled={isAuthenticating}
                    plain
                    label={
                      <FormattedText
                        id="auth.login.btn"
                        defaultMessage="Forgot password?"
                        color="primary"
                        size="large"
                      />
                    }
                    onClick={onForgotPasswordClick}
                  />
                </Box>
              </Box>
            </form>
          </Keyboard>
        )}
      />
    </Box>
  );
}

LoginScreen.defaultProps = {
  error: null,
};

LoginScreen.propTypes = {
  onForgotPasswordClick: func.isRequired,
  onButtonClick: func.isRequired,
  email: string.isRequired,
  onEmailChange: func.isRequired,
  password: string.isRequired,
  onPasswordChange: func.isRequired,
  isAuthenticating: bool.isRequired,
  error: string,
};
