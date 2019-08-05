import React, {useState} from 'react';
import {ResponsiveContext, Button, Box, Form, FormField, Text} from 'grommet';

export default function Login({isAuthenticating, onLogin, error}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function onButtonClick(e) {
    e.preventDefault();
    if (email && password) {
      onLogin({email, password});
    }
  }

  return (
    <ResponsiveContext.Consumer>
      {size => (
        <Box
          background="primary"
          justify="center"
          align="center"
          height="100vh"
          flex={{grow: 1}}
        >
          <Box
            background="white"
            elevation="small"
            width={size === 'small' ? '100%' : '475px'}
            fill={size === 'small'}
            pad="medium"
          >
            <Form>
              <Box gap="medium">
                <FormField
                  name="email"
                  label="Email"
                  onChange={e => setEmail(e.target.value)}
                />
                <FormField
                  name="password"
                  type="password"
                  label="Password"
                  onChange={e => setPassword(e.target.value)}
                />
              </Box>
              <Box
                pad={{top: 'large', bottom: error ? 'small' : 'medium'}}
                justify="center"
                align="center"
              >
                <Box>
                  <Button
                    disabled={isAuthenticating}
                    type="submit"
                    label="Login"
                    onClick={onButtonClick}
                  />
                </Box>
              </Box>
              {error && (
                <Box pad={{bottom: 'small'}}>
                  <Text color="status-critical">{error}</Text>
                </Box>
              )}
            </Form>
          </Box>
        </Box>
      )}
    </ResponsiveContext.Consumer>
  );
}
