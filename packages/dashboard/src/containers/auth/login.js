import React, {useState} from 'react';
import {useHistory} from 'react-router-dom';
import {Box, Keyboard} from 'grommet';

import RoundedBox from '@datawallet/ui/components/rounded-box';
import FormField from '@datawallet/ui/components/form-field';
import FormattedText from '@datawallet/ui/components/formatted-text';
import Button from '@datawallet/ui/components/button';
import AsyncButton from '@datawallet/ui/components/async-button';
import {bool, func, string} from 'prop-types';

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
    <Box justify="center" align="center" height="100vh" flex={{grow: 1}}>
      <RoundedBox
        contentBoxStyle={{width: 'xlarge'}}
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
            <Box pad={{horizontal: 'large', bottom: 'medium'}}>
              <Box gap="medium">
                <FormField
                  name="email"
                  placeholder="Email"
                  onChange={e => setEmail(e.target.value)}
                  value={email}
                  autoComplete="username"
                />
                <FormField
                  name="password"
                  type="password"
                  placeholder="Password"
                  onChange={e => setPassword(e.target.value)}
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
                  onClick={() => redirect('/forgot')}
                />
              </Box>
            </Box>
          </Keyboard>
        )}
      />
    </Box>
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
