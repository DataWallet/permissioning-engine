import React from 'react';
import {bool, func, string} from 'prop-types';
import {Box, Keyboard, Text} from 'grommet';

import RoundedBox from '../../../components/rounded-box';
import FormField from '../../../components/form-field';
import FormattedText from '../../../components/formatted-text';
import Button from '../../../components/button';
import AsyncButton from '../../../components/async-button';

export default function ForgotScreen({
  onBackToLogin,
  onButtonClick,
  email,
  onEmailChange,
  error,
  toast,
  isAuthenticating,
}) {
  return (
    <Box justify="center" align="center" height="100vh" flex={{grow: 1}}>
      <RoundedBox
        contentBoxStyle={{width: 'xlarge'}}
        headerRender={() => (
          <Box
            pad={{horizontal: 'large', bottom: 'medium'}}
            border={{side: 'bottom', color: 'light-2'}}
          >
            <FormattedText
              id="auth.forgot.title"
              defaultMessage="Reset your password"
              size="xxlarge"
            />
          </Box>
        )}
        render={() => (
          <Keyboard onEnter={onButtonClick}>
            <Box pad={{horizontal: 'large', bottom: 'medium'}}>
              <FormField
                name="email"
                placeholder="Email"
                onChange={e => onEmailChange(e.target.value)}
                value={email}
                autoComplete="username"
                error={error}
                disabled={toast}
              />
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
                        id="auth.forgot.btn"
                        defaultMessage="Send reset email"
                        color="light-1"
                      />
                    }
                    onClick={onButtonClick}
                  />
                </Box>
                <Button
                  disabled={isAuthenticating || toast}
                  plain
                  label={
                    <FormattedText
                      id="auth.forgot.btn"
                      defaultMessage="Back to login"
                      color="primary"
                      size="large"
                    />
                  }
                  onClick={onBackToLogin}
                />
              </Box>
              {toast && (
                <Box pad={{top: 'large', bottom: 'medium'}}>
                  <Text color="primary" size="medium">
                    {toast}
                  </Text>
                </Box>
              )}
            </Box>
          </Keyboard>
        )}
      />
    </Box>
  );
}

ForgotScreen.defaultProps = {
  error: null,
  toast: null,
};

ForgotScreen.propTypes = {
  onBackToLogin: func.isRequired,
  onButtonClick: func.isRequired,
  email: string.isRequired,
  onEmailChange: func.isRequired,
  error: string,
  toast: string,
  isAuthenticating: bool.isRequired,
};
