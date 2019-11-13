import React from 'react';
import {bool, func, string} from 'prop-types';
import {Box, Keyboard, Text} from 'grommet';

import RoundedBox from '../../../components/rounded-box';
import FormField from '../../../components/form-field';
import FormattedText from '../../../components/formatted-text';
import Button from '../../../components/button';
import AsyncButton from '../../../components/async-button';

export default function ResetScreen({
  email,
  newPassword,
  onNewPasswordChange,
  passwordRepeat,
  onPasswordRepeatChange,
  error,
  toast,
  onButtonClick,
  onBackToLogin,
  disabled,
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
              <Box gap="medium">
                <FormField
                  name="email"
                  placeholder="Email"
                  readOnly
                  disabled
                  autoComplete={false}
                  value={email}
                />
                <FormField
                  disabled={toast}
                  name="newPassword"
                  placeholder="New password"
                  onChange={e => onNewPasswordChange(e.target.value)}
                  value={newPassword}
                  autoComplete="new-password"
                  type="password"
                />
                <FormField
                  disabled={toast}
                  name="passwordRepeat"
                  placeholder="Repeat new password"
                  onChange={e => onPasswordRepeatChange(e.target.value)}
                  value={passwordRepeat}
                  autoComplete="new-password"
                  type="password"
                  error={
                    passwordRepeat && passwordRepeat !== newPassword
                      ? 'Both passwords must be identical'
                      : error
                  }
                />
              </Box>
              <Box>
                <Box
                  pad={{top: 'large', bottom: 'medium'}}
                  justify="between"
                  align="center"
                  direction="row"
                >
                  <Box>
                    <AsyncButton
                      disabled={disabled}
                      pending={isAuthenticating}
                      type="submit"
                      primary
                      color="light-1"
                      label={
                        <FormattedText
                          id="auth.forgot.btn"
                          defaultMessage="Reset password"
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
            </Box>
          </Keyboard>
        )}
      />
    </Box>
  );
}

ResetScreen.defaultProps = {
  error: null,
  toast: null,
};

ResetScreen.propTypes = {
  email: string.isRequired,
  newPassword: string.isRequired,
  onNewPasswordChange: func.isRequired,
  passwordRepeat: string.isRequired,
  onPasswordRepeatChange: func.isRequired,
  error: string,
  toast: string,
  onButtonClick: func.isRequired,
  onBackToLogin: func.isRequired,
  disabled: bool.isRequired,
  isAuthenticating: bool.isRequired,
};
