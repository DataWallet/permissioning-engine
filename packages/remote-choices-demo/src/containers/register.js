import React, {useState} from 'react';
import {Box, Keyboard} from 'grommet';
import jsonwebtoken from 'jsonwebtoken';
import {isEmail} from 'validator';

import {FRONT_END_URL} from '@datawallet/constants/urls';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import FormField from '@datawallet/ui/components/form-field';
import FormattedText from '@datawallet/ui/components/formatted-text';
import CheckBox from '@datawallet/ui/components/check-box';
import AsyncButton from '@datawallet/ui/components/async-button';
import dwSDK from '@datawallet/permissioning-engine-sdk/lib';
import {gmFakePrivateKey} from '@datawallet/common/utils/keys';

const companyId = '00000000-0000-0000-0000-000000000000';

export default function Register() {
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [errors, setErrors] = useState({email: null, password: null});
  const [checked, setChecked] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  async function submitForm() {
    const emailError =
      !email || !isEmail(email) ? 'The given email is incorrect' : null;
    const passwordError = !password ? 'Invalid password' : null;
    setErrors({
      email: emailError,
      password: passwordError,
    });
    if (emailError || passwordError) {
      return;
    }

    setSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 10));
    const token = jsonwebtoken.sign(
      {
        sub: '00000000-0000-0000-0000-000000001234',
        email,
        iss: companyId,
        iat: Date.now(),
      },
      gmFakePrivateKey,
      {
        algorithm: 'RS256',
      },
    );

    dwSDK.push(['config', companyId]);
    await dwSDK.push([
      'remoteChoice',
      token,
      ['1c29119c-94cc-4300-9c0d-185236cd969f'],
      checked,
    ]);

    await new Promise(resolve => setTimeout(resolve, 1000));
    setSubmitting(false);

    window.location = `${FRONT_END_URL}?id_token=${token}`;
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
              defaultMessage="Register for Acme Autos"
              size="xxlarge"
            />
          </Box>
        )}
        render={() => (
          <Keyboard onEnter={submitForm}>
            <Box pad={{horizontal: 'large', bottom: 'medium'}}>
              <Box gap="medium">
                <FormField
                  name="email"
                  placeholder="email"
                  autoComplete="email"
                  onChange={e => setEmail(e.target.value)}
                  value={email}
                  error={errors.email}
                />
                <FormField
                  name="password"
                  type="password"
                  placeholder="Password"
                  onChange={e => setPassword(e.target.value)}
                  value={password}
                  error={errors.password}
                  autoComplete="current-password"
                />

                <Box direction="row" gap="small" align="center" justify="end">
                  <FormattedText
                    id="remote-choices-demo.checkbox"
                    defaultMessage="Sign up for our newsletter"
                  />
                  <CheckBox
                    color="primary"
                    checked={checked}
                    onChange={() => setChecked(!checked)}
                  />
                </Box>
              </Box>
              <Box pad={{top: 'small'}}>
                <AsyncButton
                  pending={submitting}
                  type="submit"
                  primary
                  color="light-1"
                  label={
                    <FormattedText
                      id="auth.register.btn"
                      defaultMessage="Register"
                      color="light-1"
                    />
                  }
                  onClick={submitForm}
                />
              </Box>
            </Box>
          </Keyboard>
        )}
      />
    </Box>
  );
}
