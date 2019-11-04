import React, {useEffect, useState} from 'react';
import {isEmail} from 'validator';
import {Box, Markdown, Keyboard} from 'grommet';
import Content from '@datawallet/ui/components/dashboard/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import FormField from '@datawallet/ui/components/form-field';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import User from '../../state/user';

function Profile() {
  const {user, update} = User.useContainer();
  const [savingUpdate, setSavingUpdate] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [name, setName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordRepeat, setNewPasswordRepeat] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    setEmail(user.email);
  }, [user.email]);
  useEffect(() => {
    setName(user.name);
  }, [user.name]);

  useEffect(() => {
    if (email && !isEmail(email)) {
      setEmailError('Invalid email address');
    } else {
      setEmailError(null);
    }
  }, [email]);

  useEffect(() => {
    if (!showConfirmModal) {
      setCurrentPassword('');
      setFetchError('');
    }
  }, [showConfirmModal]);

  const isPristine =
    email &&
    email === user.email &&
    (name && name === user.name) &&
    !newPassword;
  const passwordsDifferent = newPassword !== newPasswordRepeat;
  const disabled = isPristine || passwordsDifferent;

  function resetForm() {
    setShowConfirmModal(false);
    setEmailError(null);
    setNewPassword('');
    setNewPasswordRepeat('');
    setCurrentPassword('');
    setFetchError('');
  }

  async function onSaveChanges() {
    if (!currentPassword) {
      return;
    }
    setSavingUpdate(true);

    const partial = {
      currentPassword,
    };
    if (email !== user.email) {
      partial.email = email;
    }
    if (name !== user.name) {
      partial.name = name;
    }
    if (newPassword) {
      partial.newPassword = newPassword;
    }
    try {
      await update(partial);
      resetForm();
    } catch (e) {
      setFetchError(e.message);
    }
    setSavingUpdate(false);
  }

  return (
    <Content>
      <RoundedBox
        withShadow
        containerBorder={{flex: 'grow'}}
        contentBoxStyle={{
          width: 'xlarge',
          pad: {top: 'small'},
        }}
        headerRender={() => (
          <Box
            justify="between"
            align="center"
            direction="row"
            pad={{vertical: '', horizontal: 'large'}}
          >
            <FormattedText
              weight={500}
              size="xxlarge"
              id="settings.profile.title"
              defaultMessage="Profile"
            />
            <Button
              disabled={disabled}
              primary
              onClick={() => setShowConfirmModal(true)}
              label={
                <FormattedText
                  color="light-1"
                  id="settings.profile.save-btn"
                  size="large"
                  defaultMessage={savingUpdate ? 'Saving…' : 'Save changes'}
                />
              }
            />
          </Box>
        )}
        render={() => (
          <Keyboard
            onEnter={() => {
              if (!disabled) {
                setShowConfirmModal(true);
              }
            }}
          >
            <Box flex={{shrink: 0}} pad={{top: 'medium'}}>
              <Box pad="large" border={{side: 'top', color: 'light-2'}}>
                <FormField
                  disabled={savingUpdate}
                  value={name}
                  placeholder="Display name"
                  error={
                    user.name && !name
                      ? 'You cannot have no display name'
                      : null
                  }
                  onChange={evt => setName(evt.target.value)}
                  type="text"
                  name="name"
                />
              </Box>
              <Box pad="large" border={{side: 'top', color: 'light-2'}}>
                <FormField
                  disabled={savingUpdate}
                  value={email}
                  placeholder="Email address"
                  error={
                    user.email && !email
                      ? 'You cannot have no email address'
                      : emailError
                  }
                  onChange={evt => setEmail(evt.target.value)}
                  type="email"
                  autoComplete="username"
                  name="email"
                />
              </Box>
              <Box
                pad="large"
                gap="medium"
                border={{side: 'top', color: 'light-2'}}
              >
                <FormattedText
                  color="dark-1"
                  id="settings.profile.new-pwd"
                  size="xlarge"
                  defaultMessage="Change password"
                />
                <FormField
                  disabled={savingUpdate}
                  value={newPassword}
                  placeholder="New password"
                  onChange={evt => setNewPassword(evt.target.value)}
                  type="password"
                  autoComplete="new-password"
                  name="new-password"
                />
                <FormField
                  disabled={savingUpdate}
                  value={newPasswordRepeat}
                  error={
                    newPassword && newPasswordRepeat && passwordsDifferent
                      ? 'Both passwords must be identical'
                      : null
                  }
                  placeholder="Repeat new password"
                  onChange={evt => setNewPasswordRepeat(evt.target.value)}
                  type="password"
                  autoComplete="new-password"
                  name="new-password"
                />
              </Box>
            </Box>
          </Keyboard>
        )}
      />
      {showConfirmModal && (
        <ConfirmModal
          disabled={savingUpdate || !currentPassword}
          confirmText={savingUpdate ? 'Saving…' : 'Confirm'}
          cancelText="Cancel"
          onDismiss={() => setShowConfirmModal(false)}
          onConfirm={onSaveChanges}
          renderHeader={() => (
            <FormattedText
              size="xxlarge"
              weight="500"
              margin={{bottom: 'xsmall'}}
              id="member-removal-modal-header"
              defaultMessage="Confirm with password"
            />
          )}
          renderBody={() => (
            <Keyboard onEnter={onSaveChanges}>
              <Box gap="large">
                <FormattedText
                  color="dark-1"
                  id="member-removal-modal-body"
                  defaultMessage={`As you're about to change important information, for your security we require you to re-enter your **current** password.`}
                  as={Markdown}
                />
                <FormField
                  disabled={savingUpdate}
                  value={currentPassword}
                  placeholder="Current password"
                  error={fetchError}
                  onChange={evt => setCurrentPassword(evt.target.value)}
                  type="password"
                  autoComplete="current-password"
                  name="current-password"
                />
              </Box>
            </Keyboard>
          )}
        />
      )}
    </Content>
  );
}

export default Profile;
