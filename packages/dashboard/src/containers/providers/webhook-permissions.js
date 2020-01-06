import React, {useState, useEffect} from 'react';
import {Route} from 'react-router';
import {withRouter} from 'react-router-dom';
import {isURL} from 'validator';
import * as R from 'ramda';
import {isLive} from '@datawallet/constants/environment';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import PermissionsContainer from '@datawallet/ui/components/dashboard/integrations/permissions';
import Permissions from '@datawallet/ui/components/dashboard/integrations/permissions/providers/webhooks';
import {Box} from 'grommet';
import User from '../../state/user';
import Company from '../../state/company';
import Notification from '../../state/notifications';
import Webhooks from '../../state/providers/webhooks';
import {USER_PERMISSIONS_INTEGRATIONS} from '../../utils/integrations';

function WebhooksProvider() {
  const requestType = 'permissions';
  const {user} = User.useContainer();
  const {company} = Company.useContainer();
  const {
    saving,
    apiSettings,
    allApiSettings,
    saveChanges,
    fetchApiSettings,
    removeApiSettings,
  } = Webhooks.useContainer();
  const {notify} = Notification.useContainer();
  const [url, setUrl] = useState('');
  const [inputError, setInputError] = useState(null);

  const canSave =
    !saving &&
    url &&
    url !== R.path([requestType, 'url'], apiSettings) &&
    !inputError;

  useEffect(() => {
    fetchApiSettings();
  }, [fetchApiSettings]);

  useEffect(() => {
    setUrl(R.defaultTo('', R.path([requestType, 'url'], apiSettings)));
  }, [apiSettings, requestType]);

  useEffect(() => {
    const valid = !url || isURL(url, isLive ? null : {require_tld: false});
    setInputError(valid ? null : 'Not a valid URL');
  }, [url]);

  if (!user) {
    return null;
  }

  const PAYLOAD_EXAMPLE = `\`\`\`json
{
  "optIn": <Boolean>,
  "useCaseId": <Boolean>,
  "correlationId": <uuid>,
  "userId": <uuid>,
  "companyId": <uuid>,
  "passthrough": <string>
}\`\`\``;

  const onSave = canSave
    ? () =>
        saveChanges({requestType, url}).then(() =>
          notify({
            message: 'Webhook configuration updated successfully!',
            type: 'SUCCESS',
          }),
        )
    : null;

  return (
    <PermissionsContainer
      {...USER_PERMISSIONS_INTEGRATIONS.webhooks}
      onSave={onSave}
      apiSettings={allApiSettings}
      requestType={requestType}
      onRemoveIntegration={({provider, action}) =>
        removeApiSettings({provider, action})
      }
    >
      <Route
        path="/integrations/permissions/webhooks"
        render={() => {
          return (
            <Box>
              <Permissions
                companyName={company.name}
                userChosenURL={url}
                inputError={inputError}
                onChangeURL={setUrl}
                payloadExample={PAYLOAD_EXAMPLE}
                responseURL={`${ADMIN_SERVICE_URL}/webhooks/custom/${company.id}`}
              />
            </Box>
          );
        }}
      />
    </PermissionsContainer>
  );
}

export default withRouter(WebhooksProvider);
