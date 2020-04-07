/* eslint-disable react/forbid-prop-types */
import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {withRouter} from 'react-router';
import {Box, Text, Keyboard, Markdown} from 'grommet';
import keys from 'lodash/keys';
import DefaultPopoverMenu from '../../../components/popover-menu';
import FormattedText from '../../../components/formatted-text';

import ConfirmModal from '../../../modals/confirm';
import FormField from '../../../components/form-field';

const ListView = ({
  // eslint-disable-next-line react/prop-types
  history: {push: redirect},
  data,
  onRestoreClick,
  fetching,
}) => {
  const [confirm, setConfirmModalOpen] = useState(null);
  const [password, setPassword] = useState('');
  const [deployError, setDeployError] = useState(null);
  const [selectedVersionId, setSelectedVersionId] = useState(null);

  async function onRestoreDraft() {
    if (password) {
      try {
        await onRestoreClick({id: selectedVersionId, password});
        setConfirmModalOpen(null);
      } catch (e) {
        setDeployError(e.message);
      }
    }
  }
  const dataKeys = keys(data).sort(
    (a, b) =>
      new Date(data[a].createdAt).getTime() -
      new Date(data[b].createdAt).getTime(),
  );

  if (dataKeys.length === 0) {
    return (
      <Box pad={{horizontal: 'large', vertical: 'large'}}>
        <Text size="large"> No deployments yet! </Text>
      </Box>
    );
  }
  return (
    <>
      {dataKeys
        .slice()
        .reverse()
        .map((key, i) => {
          const dataObj = data[key];
          const menuItems = [
            {
              label: 'View',
              onClick: () =>
                redirect(`/settings/deploy/versions/${dataObj.id}`),
            },
          ];
          if (!dataObj.current) {
            menuItems.push({
              label: 'Restore',
              onClick: () => {
                setConfirmModalOpen(true);
                setSelectedVersionId(dataObj.id);
              },
            });
          }
          const currentStatus = (() => {
            if (dataObj.error) {
              return {text: 'Errored', color: 'alert'};
            }
            if (dataObj.txDetails) {
              return {text: 'Deployed', color: 'primary'};
            }

            return {text: 'Deploying', color: 'primary'};
          })();

          return (
            <Box
              key={key}
              border={
                i < dataKeys.length - 1
                  ? {side: 'bottom', color: 'light-2'}
                  : null
              }
            >
              <Box pad={{vertical: 'large', horizontal: 'large'}}>
                <Box
                  direction="row-responsive"
                  justify="between"
                  gap="medium"
                  flex={{grow: 1}}
                >
                  <Box gap="small" flex={{shrink: 1}}>
                    <Box direction="row" gap="medium">
                      <Text weight={500} size="large">
                        Version{' '}
                        {dataKeys.findIndex(id => id === String(dataObj.id)) +
                          1}
                      </Text>
                      {dataObj.current && (
                        <Text
                          color={currentStatus.color}
                          size="large"
                          weight={500}
                        >
                          {currentStatus.text}
                        </Text>
                      )}
                    </Box>
                    <Text color="dark-2" size="large" truncate>
                      {dataObj.description
                        ? dataObj.description
                        : 'No deployment message'}
                    </Text>
                    {dataObj.current && currentStatus.text === 'Errored' && (
                      <Text color="alert" size="small">
                        Something went wrong. Please contact support.
                      </Text>
                    )}
                  </Box>
                  <Box flex={{grow: 0, shrink: 0}} direction="row" gap="xlarge">
                    <Text color="dark-2" size="large">
                      {new Date(dataObj.createdAt).toLocaleString()}
                    </Text>
                    <Box>
                      <DefaultPopoverMenu items={menuItems} />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          );
        })}
      {confirm && (
        <ConfirmModal
          disabled={fetching || !password}
          confirmText={fetching ? 'Restoring…' : 'Restore'}
          cancelText="Cancel"
          onConfirm={onRestoreDraft}
          renderHeader={() => (
            <Box>
              <FormattedText
                size="xxlarge"
                weight={500}
                margin={{bottom: 'xsmall'}}
                id="warning-confirmation.title"
                defaultMessage="Are you sure you want to restore this version?"
              />
            </Box>
          )}
          renderBody={() => (
            <Keyboard onEnter={onRestoreDraft}>
              <Box gap="large">
                <FormattedText
                  size="large"
                  weight={500}
                  color="dark-2"
                  margin={{bottom: 'xsmall'}}
                  id="warning-confirmation.subtitle"
                  defaultMessage="Any unsaved work will be lost!"
                />
                <FormattedText
                  color="dark-1"
                  id="deploy-modal-body"
                  defaultMessage={`As you're about to change important information, for your security we require you to re-enter your **current** password.`}
                  as={Markdown}
                />
                <FormField
                  disabled={fetching}
                  value={password}
                  placeholder="Current password"
                  error={deployError}
                  onChange={evt => setPassword(evt.target.value)}
                  type="password"
                  autoComplete="current-password"
                  name="current-password"
                />
              </Box>
            </Keyboard>
          )}
          onDismiss={() => setConfirmModalOpen(null)}
          alert
        />
      )}
    </>
  );
};

ListView.defaultProps = {
  data: {},
  fetching: false,
};

ListView.propTypes = {
  data: PropTypes.object,
  fetching: PropTypes.bool,
  onRestoreClick: PropTypes.func.isRequired,
};

export default withRouter(ListView);
