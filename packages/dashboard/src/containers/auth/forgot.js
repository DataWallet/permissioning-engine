import React, {useState, useCallback, useEffect} from 'react';
import {bool, func} from 'prop-types';
import {useHistory} from 'react-router-dom';
import {Box, Keyboard, Text} from 'grommet';

import RoundedBox from '@datawallet/ui/components/rounded-box';
import FormField from '@datawallet/ui/components/form-field';
import FormattedText from '@datawallet/ui/components/formatted-text';
import Button from '@datawallet/ui/components/button';
import AsyncButton from '@datawallet/ui/components/async-button';

export default function Forgot({isAuthenticating, onSendEmail}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const {push: redirect} = useHistory();

  const onButtonClick = useCallback(
    async evt => {
      evt.preventDefault();
      setError(null);
      if (email) {
        try {
          await onSendEmail(email);
          setToast(
            "If your email exists in our database, and you've requested an email reset less than 24 hours ago, you should have received an email.",
          );
        } catch (err) {
          setError(err.message);
          setToast(null);
        }
      }
    },
    [email, onSendEmail],
  );

  useEffect(() => {
    if (error) {
      setError(null);
    }
  }, [email]); // eslint-disable-line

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
                onChange={e => setEmail(e.target.value)}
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
          </Keyboard>
        )}
      />
    </Box>
  );
}

Forgot.propTypes = {
  isAuthenticating: bool.isRequired,
  onSendEmail: func.isRequired,
};
