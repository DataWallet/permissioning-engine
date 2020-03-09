import React, {useState} from 'react';
import {bool, func, string} from 'prop-types';
import {Box, Keyboard} from 'grommet';

import RoundedBox from '../../../components/rounded-box';
import FormField from '../../../components/form-field';
import FormattedText from '../../../components/formatted-text';
import Button from '../../../components/button';
import AsyncButton from '../../../components/async-button';
import ToSAndPrivacyCheckbox from '../../../components/tos-privacy-checkbox';

export default function JoinScreen({
  companyName,
  onButtonClick,
  onBackToLoginClick,
  email,
  newPassword,
  onChangeNewPassword,
  passwordRepeat,
  onChangePasswordRepeat,
  name,
  onChangeName,
  error,
  disabled,
  isAuthenticating,
}) {
  const [acceptedTermsAndConditions, setAcceptedTermsAndConditions] = useState(
    false,
  );

  const buttonDisabled = disabled || !acceptedTermsAndConditions;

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
              id="auth.join.title"
              defaultMessage="Join {companyName}"
              values={{companyName}}
              size="xxlarge"
            />
          </Box>
        )}
        render={() => (
          <Keyboard
            onEnter={() => {
              if (!buttonDisabled) {
                onButtonClick();
              }
            }}
          >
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
                  name="name"
                  placeholder="Name"
                  onChange={e => onChangeName(e.target.value)}
                  value={name}
                  autoComplete="name"
                />
                <FormField
                  name="newPassword"
                  placeholder="New password"
                  onChange={e => onChangeNewPassword(e.target.value)}
                  value={newPassword}
                  autoComplete="new-password"
                  type="password"
                />
                <FormField
                  name="passwordRepeat"
                  placeholder="Repeat new password"
                  onChange={e => onChangePasswordRepeat(e.target.value)}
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
              <Box pad={{top: 'large', bottom: 'medium'}}>
                <ToSAndPrivacyCheckbox
                  accepted={acceptedTermsAndConditions}
                  onChange={setAcceptedTermsAndConditions}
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
                      disabled={buttonDisabled}
                      pending={isAuthenticating}
                      type="submit"
                      primary
                      color="light-1"
                      label={
                        <FormattedText
                          id="auth.join.btn"
                          defaultMessage="Create account with {companyName}"
                          values={{companyName}}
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
                        id="auth.join.btn"
                        defaultMessage="Back to login"
                        color="primary"
                        size="large"
                      />
                    }
                    onClick={onBackToLoginClick}
                  />
                </Box>
              </Box>
            </Box>
          </Keyboard>
        )}
      />
    </Box>
  );
}

JoinScreen.defaultProps = {
  error: null,
};

JoinScreen.propTypes = {
  companyName: string.isRequired,
  onButtonClick: func.isRequired,
  onBackToLoginClick: func.isRequired,
  email: string.isRequired,
  newPassword: string.isRequired,
  onChangeNewPassword: func.isRequired,
  passwordRepeat: string.isRequired,
  onChangePasswordRepeat: func.isRequired,
  name: string.isRequired,
  onChangeName: func.isRequired,
  error: string,
  disabled: bool.isRequired,
  isAuthenticating: bool.isRequired,
};
