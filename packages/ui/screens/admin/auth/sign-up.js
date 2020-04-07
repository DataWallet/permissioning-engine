import React from 'react';
import {func, string, shape} from 'prop-types';
import {Box, Keyboard} from 'grommet';

import RoundedBox from '../../../components/rounded-box';
import FormField from '../../../components/form-field';
import FormattedText from '../../../components/formatted-text';
import Button from '../../../components/button';
import AsyncButton from '../../../components/async-button';

export default function SignUpScreen({
  onButtonClick,
  email,
  onEmailChange,
  companyName,
  onCompanyNameChange,
  errors,
  redirectToLoginScreen,
}) {
  const {emailError, companyNameError} = errors || {};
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
              defaultMessage="Register your company now"
              size="xxlarge"
            />
          </Box>
        )}
        render={() => (
          <Keyboard onEnter={onButtonClick}>
            <Box pad={{horizontal: 'large', bottom: 'medium'}}>
              <Box gap="medium">
                <FormField
                  name="companyName"
                  placeholder="Company name"
                  onChange={e => onCompanyNameChange(e.target.value)}
                  value={companyName}
                  error={companyNameError}
                />
                <FormField
                  name="email"
                  placeholder="Email"
                  onChange={e => onEmailChange(e.target.value)}
                  value={email}
                  autoComplete="username"
                  error={emailError}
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
                    // pending={isAuthenticating}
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
                    onClick={onButtonClick}
                  />
                </Box>
                <Button
                  // disabled={isAuthenticating}
                  plain
                  label={
                    <FormattedText
                      id="auth.register.login.btn"
                      defaultMessage="Already have an account? Login!"
                      color="primary"
                      size="large"
                    />
                  }
                  onClick={redirectToLoginScreen}
                />
              </Box>
            </Box>
          </Keyboard>
        )}
      />
    </Box>
  );
}

SignUpScreen.defaultProps = {
  errors: {},
};

SignUpScreen.propTypes = {
  onButtonClick: func.isRequired,
  redirectToLoginScreen: func.isRequired,
  email: string.isRequired,
  onEmailChange: func.isRequired,
  companyName: string.isRequired,
  onCompanyNameChange: func.isRequired,
  errors: shape({
    emailError: string,
    companyNameError: string,
  }),
};
