import React, {useState, useCallback, useEffect} from 'react';
import {bool, func} from 'prop-types';
import {useHistory, useParams} from 'react-router-dom';
import {Box, Keyboard, Text} from 'grommet';

import RoundedBox from '@datawallet/ui/components/rounded-box';
import FormField from '@datawallet/ui/components/form-field';
import FormattedText from '@datawallet/ui/components/formatted-text';
import Button from '@datawallet/ui/components/button';
import AsyncButton from '@datawallet/ui/components/async-button';

export default function Reset({
  getEmailWithResetToken,
  isAuthenticating,
  onResetPassword,
}) {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const {push: redirect} = useHistory();
  const {resetToken} = useParams();

  const disabled =
    isAuthenticating || !newPassword || newPassword !== passwordRepeat || toast;

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (newPassword && newPassword === passwordRepeat) {
        try {
          await onResetPassword({password: newPassword, token: resetToken});
          setNewPassword('');
          setPasswordRepeat('');
          // TODO: replace this by redirect to login + show notification
          setToast(
            'Your password was reset successfully. You can now login with your new password',
          );
        } catch (err) {
          setError(err.message);
        }
      }
    },
    [newPassword, passwordRepeat, onResetPassword, resetToken],
  );

  useEffect(() => {
    async function fetchEmail() {
      if (!email && resetToken) {
        try {
          setEmail(await getEmailWithResetToken(resetToken));
        } catch (e) {
          redirect('/login');
        }
      }
    }
    fetchEmail();
  }, [email, getEmailWithResetToken, redirect, resetToken]);

  return (
    <Box justify="center" align="center" height="100vh" flex={{grow: 1}}>
      <RoundedBox
        contentBoxStyle={{width: '600px'}}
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
                  onChange={e => setNewPassword(e.target.value)}
                  value={newPassword}
                  autoComplete="new-password"
                  type="password"
                />
                <FormField
                  disabled={toast}
                  name="passwordRepeat"
                  placeholder="Repeat new password"
                  onChange={e => setPasswordRepeat(e.target.value)}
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
                    onClick={() => redirect('/login')}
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

Reset.propTypes = {
  isAuthenticating: bool.isRequired,
  onResetPassword: func.isRequired,
  getEmailWithResetToken: func.isRequired,
};
